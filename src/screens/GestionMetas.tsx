import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './GestionMetas.module.css'

const GOALS = [
  { id: 1, name: 'Diario reflexivo', freq: '3 días a la semana', progress: 0.66 },
  { id: 2, name: 'Meditación', freq: '2 días a la semana', progress: 0.66 },
]

export function GestionMetas() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Gestión de Metas</h1>
          <p className={styles.subtitle}>
            Pequeños pasos, grandes cambios. Aquí vives tus metas.
          </p>
          <button
            className={styles.btnAdd}
            onClick={() => navigate('/metas/crear')}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Agregar nueva meta
          </button>
        </div>

        <div className={styles.goalsList} role="list">
          {GOALS.map(goal => (
            <div key={goal.id} className={styles.goalCard} role="listitem">
              <div className={styles.goalInfo}>
                <p className={styles.goalName}>{goal.name}</p>
                <p className={styles.goalFreq}>{goal.freq}</p>
                <div className={styles.goalProgressRow}>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressFill} style={{ width: `${goal.progress * 100}%` }} />
                  </div>
                  <span className={styles.goalStatus}>Activo</span>
                </div>
              </div>
              <div className={styles.goalActions}>
                <button
                  className={styles.goalEditBtn}
                  onClick={() => navigate('/metas/crear')}
                  aria-label={`Editar ${goal.name}`}
                >
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                    <path d="M10.5 2L13 4.5L5 12.5H2.5V10L10.5 2Z" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  className={styles.goalDeleteBtn}
                  aria-label={`Eliminar ${goal.name}`}
                >
                  <svg width="13" height="15" viewBox="0 0 13 15" fill="none" aria-hidden="true">
                    <path d="M1 4h11M4 4V2h5v2M2 4l.8 9h7.4L11 4" stroke="#ba1a1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <AiCard
          label="Mira IA"
          text="Mira IA te ha acompañado durante 4 semanas, ayudándote a guiarte en preguntas para tu bienestar diario."
        />
      </main>

      <BottomNav />
    </div>
  )
}
