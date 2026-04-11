import { useNavigate } from 'react-router-dom'
import styles from './Welcome.module.css'

export function Welcome() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      {/* Hero section — centered icon + decorative circles */}
      <div className={styles.heroSection}>
        <div className={styles.decorCircleLarge} aria-hidden="true" />
        <div className={styles.decorCircleSmall} aria-hidden="true" />
        <div className={styles.decorCirclePurple} aria-hidden="true" />

        <div className={styles.iconContainer}>
          {/* Leaf / plant icon representing MIRA */}
          <svg width="73" height="73" viewBox="0 0 73 73" fill="none" aria-hidden="true">
            <path
              d="M36.5 8C36.5 8 16 20 16 38C16 50.15 25.85 60 38 60C38 60 38 44 54 34C54 34 44 40 38 56C38 56 52 46 56 32C56 32 58 16 36.5 8Z"
              fill="var(--color-green-primary)"
            />
            <path
              d="M36.5 8C36.5 8 30 28 36.5 60"
              stroke="var(--color-green-primary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Branding + tagline */}
      <div className={styles.branding}>
        <h1 className={styles.appName}>Mira</h1>
        <p className={styles.tagline}>
          Tu espacio para conocerte mejor,<br />un día a la vez.
        </p>
      </div>

      {/* Action buttons */}
      <div className={styles.actions}>
        <button className={styles.btnPrimary} onClick={() => navigate('/onboarding/accesibilidad')}>
          Empezar
        </button>
        <button className={styles.btnGhost} onClick={() => navigate('/home')}>
          Ya tengo una cuenta
        </button>
      </div>
    </div>
  )
}
