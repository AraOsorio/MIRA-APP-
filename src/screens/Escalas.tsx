import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './Escalas.module.css'

const SCALES = [
  { id: 'animo',   label: 'Estado de ánimo',  min: 'Mal',  max: 'Bien',   iconColor: '#b1f0ce' },
  { id: 'energia', label: 'Nivel de Energía',  min: 'Bajo', max: 'Óptimo', iconColor: '#b1f0ce' },
  { id: 'calma',   label: 'Calma Mental',      min: 'No',   max: 'Sí',     iconColor: '#92f7c3' },
]

const ICONS: Record<string, React.ReactElement> = {
  animo: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7.5" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
      <path d="M6 10c.5 1.5 1.5 2.5 3 2.5s2.5-1 3-2.5" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="6.5" cy="7.5" r="1" fill="var(--color-green-primary)"/>
      <circle cx="11.5" cy="7.5" r="1" fill="var(--color-green-primary)"/>
    </svg>
  ),
  energia: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M10 2L4 10h7l-3 6 8-10h-6l3-4z" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  calma: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="4" stroke="var(--color-green-link)" strokeWidth="1.5"/>
      <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.1 3.1l1.4 1.4M13.5 13.5l-1.4-1.4M3.1 14.9l1.4-1.4M13.5 4.5L12.1 5.9" stroke="var(--color-green-link)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
}

export function Escalas() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ animo: 6, energia: 6, calma: 9 })

  const set = (id: string, v: number) => setValues(prev => ({ ...prev, [id]: v }))

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>¿Cómo estás hoy?</h1>
          <p className={styles.subtitle}>Desliza según cómo te sientes ahora mismo.</p>
        </div>

        <div className={styles.cards}>
          {SCALES.map(scale => (
            <div key={scale.id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.cardLeft}>
                  <div className={styles.iconBadge} style={{ background: scale.iconColor }}>
                    {ICONS[scale.id]}
                  </div>
                  <p className={styles.cardLabel}>{scale.label}</p>
                </div>
                <div className={styles.cardValue}>
                  <span className={styles.valueNum}>{values[scale.id as keyof typeof values]}</span>
                  <span className={styles.valueDenom}>/ 10</span>
                </div>
              </div>

              <div className={styles.sliderWrap}>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={values[scale.id as keyof typeof values]}
                  onChange={e => set(scale.id, Number(e.target.value))}
                  className={styles.slider}
                  aria-label={scale.label}
                />
                <div className={styles.sliderLabels}>
                  <span>{scale.min}</span>
                  <span>{scale.max}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <AiCard
          text="Parece que hoy tienes mucha calma pero energía media. Es un momento ideal para una caminata consciente o lectura creativa."
          meta="Basado en tu historial · Generado por IA"
        />
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/registro/resumen')}>
          Guardar
        </button>
        <button className={styles.btnSecondary} onClick={() => navigate('/home')}>
          Volver al Inicio
        </button>
      </footer>

      <BottomNav />
    </div>
  )
}
