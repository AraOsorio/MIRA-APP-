import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './ElegirModo.module.css'

const MODES = [
  { id: 'libre', title: 'Escritura libre', subtitle: '"Escribo lo que siento"', path: '/registro/escritura-libre' },
  { id: 'guiada', title: 'Preguntas guiadas', subtitle: '"La app me guía"', path: '/registro/preguntas-guiadas/1' },
  { id: 'escalas', title: 'Escalas 1-10', subtitle: '"Registro con números"', path: '/registro/escalas' },
]

export function ElegirModo() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('libre')

  const handleContinue = () => {
    const mode = MODES.find(m => m.id === selected)
    if (mode) navigate('/registro/carga-ia', { state: { dest: mode.path } })
  }

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>¿Cómo prefieres expresarte?</h1>
          <p className={styles.subtitle}>Elige cómo quieres registrar cómo te sientes hoy.</p>
        </div>

        <AiCard
          text="Sofía, tu sugerencia de hoy es realizar escritura libre, basándose en tus entradas de los últimos días"
          meta="Basado en tu historial · Generado por IA"
        />

        <div className={styles.options}>
          {MODES.map(mode => (
            <button
              key={mode.id}
              className={`${styles.optionCard} ${selected === mode.id ? styles.optionSelected : ''}`}
              onClick={() => setSelected(mode.id)}
              aria-pressed={selected === mode.id}
            >
              <div className={styles.optionIcon}>
                {mode.id === 'libre' && (
                  <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
                    <path d="M1 1h10a6 6 0 0 1 0 12H1V1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M1 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                )}
                {mode.id === 'guiada' && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M7.5 10h5M10 7.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                )}
                {mode.id === 'escalas' && (
                  <svg width="20" height="18" viewBox="0 0 20 18" fill="none" aria-hidden="true">
                    <path d="M2 16L7 8L12 12L17 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <div className={styles.optionText}>
                <p className={styles.optionTitle}>{mode.title}</p>
                <p className={styles.optionSub}>{mode.subtitle}</p>
              </div>
              {selected !== mode.id && (
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" className={styles.chevron}>
                  <path d="M1 1L6 6L1 11" stroke="#bfc9c1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={handleContinue}>Continuar</button>
        <button className={styles.btnSecondary} onClick={() => navigate('/home')}>Volver al Inicio</button>
        <p className={styles.step}>Paso 1 de 3</p>
      </footer>

      <BottomNav />
    </div>
  )
}
