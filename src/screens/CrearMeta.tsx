import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './CrearMeta.module.css'

const ACTIVITIES = [
  { id: 'journaling', label: 'Journaling', sub: 'Escritura reflexiva' },
  { id: 'meditacion', label: 'Meditación', sub: 'Calma mental' },
  { id: 'respiracion', label: 'Respiración', sub: 'Control y flujo' },
  { id: 'ejercicio', label: 'Ejercicio', sub: 'Energía vital' },
]

export function CrearMeta() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('journaling')
  const [freq, setFreq] = useState(3)

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Crear Nueva Meta</h1>
          <p className={styles.subtitle}>Elige qué quieres trabajar y con qué frecuencia.</p>
        </div>

        {/* Activity selection */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>¿QUÉ QUIERES CULTIVAR?</p>
          <div className={styles.activityGrid}>
            {ACTIVITIES.map(act => (
              <button
                key={act.id}
                className={`${styles.activityCard} ${selected === act.id ? styles.activitySelected : ''}`}
                onClick={() => setSelected(act.id)}
                aria-pressed={selected === act.id}
              >
                <div className={`${styles.activityIcon} ${selected === act.id ? styles.activityIconSelected : ''}`}>
                  <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
                    <rect x="1" y="1" width="16" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M5 5h8M5 8.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className={styles.activityLabel}>{act.label}</p>
                <p className={styles.activitySub}>{act.sub}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Frequency slider */}
        <section className={styles.section}>
          <div className={styles.freqHeader}>
            <p className={styles.sectionLabel}>FRECUENCIA SEMANAL</p>
            <div className={styles.freqValue}>
              <span className={styles.freqNum}>{freq}</span>
              <span className={styles.freqUnit}>días</span>
            </div>
          </div>
          <div className={styles.sliderWrap}>
            <input
              type="range"
              min={1} max={7} step={1}
              value={freq}
              onChange={e => setFreq(Number(e.target.value))}
              className={styles.slider}
              aria-label="Frecuencia semanal"
            />
            <div className={styles.sliderTicks}>
              {[1,2,3,4,5,6,7].map(n => (
                <span key={n} className={n === freq ? styles.tickActive : ''}>{n}</span>
              ))}
            </div>
          </div>
        </section>

        <AiCard
          label="Mira IA"
          text={`${freq} ${freq === 1 ? 'día es' : 'días es'} el punto ideal para formar un hábito sin agobios.`}
          compact
        />
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/metas/guardada')}>
          Guardar
        </button>
        <button className={styles.btnSecondary} onClick={() => navigate('/metas')}>
          Volver
        </button>
      </footer>

      <BottomNav />
    </div>
  )
}
