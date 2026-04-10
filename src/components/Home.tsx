import { useNavigate } from 'react-router-dom'
import { AppHeader } from './shared/AppHeader'
import { AiCard } from './shared/AiCard'
import { BottomNav } from './shared/BottomNav'
import styles from './Home.module.css'

const DAYS = [
  { key: 'L', completed: true },
  { key: 'M', completed: true },
  { key: 'M', completed: false },
  { key: 'J', completed: true },
  { key: 'V', completed: false },
  { key: 'S', completed: false },
  { key: 'D', completed: false },
]

const JOURNAL_ENTRIES = [
  {
    id: 1,
    icon: (
      <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
        <path
          d="M1 1h10a6 6 0 0 1 0 12H1V1Z"
          stroke="var(--color-green-primary)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M1 7h8" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    text: '"Ayer me sentí mucho más tranquila después de la sesión de respira...',
  },
  {
    id: 2,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="8.5" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
        <path d="M7 10.5C7.5 12 8.5 13 10 13s2.5-1 3-2.5" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="7.5" cy="8.5" r="1" fill="var(--color-green-primary)"/>
        <circle cx="12.5" cy="8.5" r="1" fill="var(--color-green-primary)"/>
      </svg>
    ),
    text: '"Hoy me cuesta concentrarme, hay mucho ruido mental...',
  },
]

export function Home() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      {/* Scrollable content */}
      <main className={styles.main}>
        {/* Greeting */}
        <section className={styles.greeting}>
          <h1 className={styles.greetingTitle}>
            Hola, Sofía 👋<br />¿Cómo estás hoy?
          </h1>
          <p className={styles.greetingDate}>7 de Julio de 2026</p>
        </section>

        {/* AI Insight Card */}
        <AiCard
          label="Mira sugiere"
          text="Sofía, tu sugerencia de hoy es realizar escritura libre, basándose en tus entradas de los últimos días"
        />

        {/* Bento Grid */}
        <div className={styles.bento}>
          {/* Main CTA — Diario */}
          <section className={styles.bentoCta} aria-label="Iniciar diario">
            <div className={styles.bentoCataHeader}>
              <svg width="27" height="24" viewBox="0 0 27 24" fill="none" aria-hidden="true">
                <rect x="3" y="2" width="21" height="20" rx="3" stroke="var(--color-bg-white)" strokeWidth="1.5"/>
                <path d="M8 7h11M8 12h11M8 17h6" stroke="var(--color-bg-white)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className={styles.bentoCtaLabel}>Diario</span>
            </div>
            <button className={styles.bentoCtaBtn} onClick={() => navigate('/registro/elegir-modo')}>
              Iniciar Registro de hoy
            </button>
          </section>

          {/* Goal tracker */}
          <section className={styles.bentoGoal} aria-label="Meta semanal">
            <div className={styles.bentoGoalHeader}>
              <div>
                <p className={styles.bentoGoalMeta}>Meta</p>
                <p className={styles.bentoGoalName}>Nombre de Meta</p>
              </div>
              <span className={styles.badge}>Últimos 7 días</span>
            </div>

            {/* Weekly days tracker */}
            <div className={styles.daysRow} role="list" aria-label="Progreso semanal">
              {DAYS.map((day, i) => (
                <div
                  key={i}
                  className={styles.dayItem}
                  role="listitem"
                  aria-label={`${day.key}: ${day.completed ? 'completado' : 'pendiente'}`}
                >
                  <div className={day.completed ? styles.dayDotDone : styles.dayDotEmpty} />
                  <span className={styles.dayLabel}>{day.key}</span>
                </div>
              ))}
            </div>

            <p className={styles.bentoGoalProgress}>3 registros — sigue así</p>

            <button className={styles.bentoGoalBtn} onClick={() => navigate('/metas')}>
              Gestionar mis metas
            </button>
          </section>

          {/* Recent journal entries */}
          <section className={styles.recentSection} aria-label="Últimos registros">
            <div className={styles.recentHeader}>
              <h2 className={styles.recentTitle}>Últimos registros</h2>
              <button className={styles.linkBtn}>Ver todo</button>
            </div>

            <ul className={styles.entriesList}>
              {JOURNAL_ENTRIES.map((entry) => (
                <li key={entry.id} className={styles.entryCard}>
                  <div className={styles.entryIconWrap} aria-hidden="true">
                    {entry.icon}
                  </div>
                  <div className={styles.entryContent}>
                    <p className={styles.entryText}>{entry.text}</p>
                    <button className={styles.entryLink}>
                      Ver completo
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                        <path d="M1.5 6.5L6.5 1.5M6.5 1.5H2.5M6.5 1.5V5.5" stroke="var(--color-green-link)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
