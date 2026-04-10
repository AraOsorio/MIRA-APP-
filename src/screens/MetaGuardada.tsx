import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './MetaGuardada.module.css'

export function MetaGuardada() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.successMsg}>
          <h1 className={styles.title}>¡Meta establecida,<br />Sofía!</h1>
          <p className={styles.desc}>
            Tu camino hacia el bienestar se construye paso a paso. Estamos aquí para acompañarte.
          </p>
        </div>

        <div className={styles.summaryCard}>
          <div className={styles.summaryIcon}>
            <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="16" height="14" rx="2.5" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
              <path d="M5 5h8M5 8.5h5" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className={styles.summaryText}>
            <p className={styles.summaryLabel}>RESUMEN</p>
            <p className={styles.summaryValue}>Journaling • 3 días a la semana</p>
          </div>
        </div>

        <button className={styles.btnHome} onClick={() => navigate('/home')}>
          Volver al Inicio
        </button>
      </main>

      <BottomNav />
    </div>
  )
}
