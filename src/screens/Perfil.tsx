import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './Perfil.module.css'

const DAYS = [
  { key: 'L', completed: true },
  { key: 'M', completed: true },
  { key: 'M', completed: false },
  { key: 'J', completed: true },
  { key: 'V', completed: false },
  { key: 'S', completed: false },
  { key: 'D', completed: false },
]

const MENU = [
  { id: 'cuenta', label: 'Cuenta', path: '/perfil/cuenta' },
  { id: 'accesibilidad', label: 'Accesibilidad', path: '/perfil/accesibilidad' },
  { id: 'privacidad', label: 'Privacidad', path: '/perfil/privacidad' },
  { id: 'ayuda', label: 'Ayuda', path: '/perfil/ayuda' },
]

export function Perfil() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <h1 className={styles.title}>Tu Perfil</h1>

        {/* Stats bento */}
        <section className={styles.statsSection} aria-label="Mi Camino">
          <p className={styles.sectionTitle}>Mi Camino</p>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIconWrap} aria-hidden="true">
                <div className={styles.statIconBg}>
                  <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                    <rect x="1" y="3" width="16" height="16" rx="3" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
                    <path d="M5 1v4M13 1v4M1 8h16" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <p className={styles.statNum}>39</p>
              <p className={styles.statLabel}>Días de reflexión</p>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIconWrap} aria-hidden="true">
                <div className={styles.statIconBg}>
                  <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                    <circle cx="9" cy="10" r="8.5" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
                    <path d="M9 6v4l3 2" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <p className={styles.statNum}>64</p>
              <p className={styles.statLabel}>Horas de reflexión</p>
            </div>
          </div>

          <p className={styles.streakLine}>39 días conociéndote mejor, Sofía.</p>

          {/* Goal tracker */}
          <div className={styles.goalTracker}>
            <div className={styles.goalTrackerHeader}>
              <div>
                <p className={styles.goalTrackerMeta}>Meta</p>
                <p className={styles.goalTrackerName}>Nombre de Meta</p>
              </div>
              <span className={styles.badge}>Últimos 7 días</span>
            </div>
            <div className={styles.daysRow} role="list">
              {DAYS.map((d, i) => (
                <div key={i} className={styles.dayItem} role="listitem" aria-label={`${d.key}: ${d.completed ? 'completado' : 'pendiente'}`}>
                  <div className={d.completed ? styles.dayDone : styles.dayEmpty} />
                  <span className={styles.dayLabel}>{d.key}</span>
                </div>
              ))}
            </div>
            <p className={styles.goalProgress}>3 registros — sigue así</p>
          </div>

          <button className={styles.btnMetas} onClick={() => navigate('/metas')}>
            Gestionar mis metas
          </button>

          <AiCard
            label="Mira IA"
            text="Mira IA te ha acompañado durante 4 semanas, ayudándote a guiarte en preguntas para tu bienestar diario."
          />
        </section>

        {/* Menu options */}
        <section className={styles.menuSection} aria-label="Configuración">
          {MENU.map(item => (
            <button
              key={item.id}
              className={styles.menuItem}
              onClick={() => navigate(item.path)}
            >
              <span className={styles.menuLabel}>{item.label}</span>
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                <path d="M1 1L6 6L1 11" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          ))}
        </section>

        <button className={styles.btnLogout} onClick={() => navigate('/')}>
          Cerrar sesión
        </button>
      </main>

      <BottomNav />
    </div>
  )
}
