import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './ResumenEjercicio.module.css'

const ANSWERS = [
  { step: 'Pregunta 1', question: '¿Cómo llegaste hoy?', answer: 'Con energía', desc: 'Con ganas de hacer cosas, activa y lista.' },
  { step: 'Pregunta 2', question: '¿Cómo está tu cuerpo ahora mismo?', answer: 'Relajado', desc: 'Sin tensión, cómodo, sin dolores.' },
  { step: 'Pregunta 3', question: '¿En qué has estado pensando esta mañana?', answer: 'El trabajo o el estudio', desc: 'Tareas pendientes, plazos, responsabilidades.' },
  { step: 'Pregunta 4', question: 'Si tu energía de hoy fuera un color, ¿cuál sería?', color: '#52b788', colorLabel: 'Verde - Crecimiento' },
]

export function ResumenEjercicio() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Resumen de tu reflexión de hoy</h1>
          <p className={styles.subtitle}>Tómate un momento para observar tus respuestas</p>
        </div>

        {/* Meta */}
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <div className={styles.metaIcon} aria-hidden="true">
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                <rect x="1" y="3" width="16" height="16" rx="3" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
                <path d="M5 1v4M13 1v4M1 8h16" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className={styles.metaText}>4 de abril</span>
          </div>
          <div className={styles.metaDivider} />
          <div className={styles.metaItem}>
            <div className={styles.metaIcon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8.5" stroke="var(--color-green-primary)" strokeWidth="1.5"/>
                <path d="M10 6v4l3 2" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className={styles.metaText}>15 minutos</span>
          </div>
        </div>

        {/* Answer cards */}
        <div className={styles.cards}>
          {ANSWERS.map((a, i) => (
            <div key={i} className={styles.card}>
              <p className={styles.cardStep}>{a.step}</p>
              <p className={styles.cardQuestion}>{a.question}</p>
              {a.color ? (
                <div className={styles.colorAnswer}>
                  <span className={styles.colorDot} style={{ background: a.color }} />
                  <span className={styles.colorLabel}>{a.colorLabel}</span>
                </div>
              ) : (
                <div className={styles.textAnswer}>
                  <p className={styles.answerTitle}>{a.answer}</p>
                  <p className={styles.answerDesc}>{a.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Final message */}
        <div className={styles.finalMsg}>
          <div className={styles.finalDivider} />
          <h2 className={styles.finalTitle}>Gracias por dedicarte este tiempo, Sofía.</h2>
        </div>

        <AiCard
          text="Parece que hoy tienes mucha calma pero energía media. Es un momento ideal para una caminata consciente o lectura creativa."
        />

        <button className={styles.btnClose} onClick={() => navigate('/home')}>
          Cerrar y volver al inicio
        </button>
      </main>

      <BottomNav />
    </div>
  )
}
