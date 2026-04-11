import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import styles from './CargaIA.module.css'

const MESSAGES = [
  'Analizando tus entradas...',
  'Preparando tu espacio...',
  'Personalizando tu experiencia...',
  'Casi listo...',
]

export function CargaIA() {
  const navigate = useNavigate()
  const location = useLocation()
  const dest = (location.state as { dest?: string })?.dest ?? '/registro/escritura-libre'

  const [progress, setProgress] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)

  // Refs to avoid stale closures and prevent double-navigation in StrictMode
  const destRef = useRef(dest)
  const navigateRef = useRef(navigate)
  const didNavigate = useRef(false)
  destRef.current = dest
  navigateRef.current = navigate

  useEffect(() => {
    const DURATION = 3000
    const INTERVAL = 30
    const steps = DURATION / INTERVAL
    let current = 0

    const timer = setInterval(() => {
      current++
      const pct = Math.min((current / steps) * 100, 100)
      setProgress(pct)
      setMsgIdx(Math.min(Math.floor((pct / 100) * MESSAGES.length), MESSAGES.length - 1))

      if (pct >= 100) {
        clearInterval(timer)
        if (!didNavigate.current) {
          didNavigate.current = true
          setTimeout(() => navigateRef.current(destRef.current), 300)
        }
      }
    }, INTERVAL)

    return () => clearInterval(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // SVG circle progress
  const R = 80
  const CIRC = 2 * Math.PI * R
  const dash = (progress / 100) * CIRC

  return (
    <div className={`${styles.screen} fade-in`} role="status" aria-live="polite">
      <div className={styles.content}>
        <div className={styles.circleWrap} aria-hidden="true">
          {/* Glow */}
          <div className={styles.glow} />

          <svg width="200" height="200" viewBox="0 0 200 200" className={styles.svg}>
            {/* Track */}
            <circle
              cx="100" cy="100" r={R}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="6"
            />
            {/* Progress arc */}
            <circle
              cx="100" cy="100" r={R}
              fill="none"
              stroke="var(--color-green-primary)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${CIRC}`}
              transform="rotate(-90 100 100)"
              style={{ transition: 'stroke-dasharray 30ms linear' }}
            />
          </svg>

          {/* Center content */}
          <div className={styles.center}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 3C16 3 6 9 6 17C6 22.52 10.48 27 16 27C21.52 27 16 17 24 13C24 13 20 16 16 26C16 26 22 20 24 14C24 14 25 7 16 3Z" fill="var(--color-green-primary)"/>
            </svg>
            <span className={styles.pct}>{Math.round(progress)}%</span>
          </div>
        </div>

        <div className={styles.textBlock}>
          <p className={styles.message}>{MESSAGES[msgIdx]}</p>
          <p className={styles.sub}>Mira está preparando tu experiencia</p>
        </div>
      </div>
    </div>
  )
}
