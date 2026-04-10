import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './PreguntaGuiada.module.css'

interface Question {
  question: string
  subtitle: string
  options: { id: string; title: string; desc: string }[]
}

const QUESTIONS: Question[] = [
  {
    question: '¿Cómo llegaste hoy?',
    subtitle: 'No hay respuesta correcta. Elige lo que más se parezca a cómo te sientes ahora.',
    options: [
      { id: 'energia', title: 'Con energía', desc: 'Con ganas de hacer cosas, activa y lista.' },
      { id: 'tranquila', title: 'Tranquila', desc: 'Sin apuro, relajada, en calma.' },
      { id: 'cansada', title: 'Cansada o pesada', desc: 'Con sueño, sin mucha energía, medio lenta.' },
    ],
  },
  {
    question: '¿Cómo está tu cuerpo ahora mismo?',
    subtitle: 'A veces el cuerpo siente cosas antes que las palabras lleguen.',
    options: [
      { id: 'relajado', title: 'Relajado', desc: 'Sin tensión, cómodo, sin dolores.' },
      { id: 'tension', title: 'Con tensión', desc: 'Hombros tensos o espalda cargada.' },
      { id: 'agotado', title: 'Agotado', desc: 'Con sueño, pesado, queriendo descansar.' },
    ],
  },
  {
    question: '¿En qué has estado pensando esta mañana?',
    subtitle: 'Elige lo que más se repite en tu cabeza. Puedes elegir más de uno.',
    options: [
      { id: 'trabajo', title: 'El trabajo o el estudio', desc: 'Tareas pendientes, plazos, responsabilidades.' },
      { id: 'alguien', title: 'Alguien cercano', desc: 'Familia, pareja, amigos o alguna conversación pendiente.' },
      { id: 'futuro', title: 'En mi futuro', desc: 'Preocupaciones económicas o incertidumbre.' },
    ],
  },
  {
    question: 'Si tu energía de hoy fuera un color, ¿cuál sería?',
    subtitle: 'No lo pienses mucho — elige el primero que te llame la atención.',
    options: [
      { id: 'azul', title: 'Calma y claridad', desc: 'Azul sereno' },
      { id: 'verde', title: 'Crecimiento', desc: 'Verde vital' },
      { id: 'amarillo', title: 'Alegría y foco', desc: 'Amarillo cálido' },
    ],
  },
]

export function PreguntaGuiada() {
  const navigate = useNavigate()
  const { step = '1' } = useParams<{ step: string }>()
  const stepNum = Math.min(Math.max(parseInt(step, 10), 1), QUESTIONS.length)
  const q = QUESTIONS[stepNum - 1]

  const [selected, setSelected] = useState<string | null>(null)
  const [custom, setCustom] = useState('')

  const isLastStep = stepNum >= QUESTIONS.length
  const nextPath = isLastStep ? '/registro/exploracion' : `/registro/preguntas-guiadas/${stepNum + 1}`

  const handleNext = () => {
    if (!selected && !custom.trim()) return
    setSelected(null)
    setCustom('')
    navigate(nextPath)
  }

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader
        step={stepNum}
        totalSteps={QUESTIONS.length}
        onBack={() => stepNum > 1 ? navigate(`/registro/preguntas-guiadas/${stepNum - 1}`) : navigate('/registro/elegir-modo')}
      />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.question}>{q.question}</h1>
          <p className={styles.subtitle}>{q.subtitle}</p>
        </div>

        <div className={styles.options}>
          {q.options.map(opt => (
            <button
              key={opt.id}
              className={`${styles.optionCard} ${selected === opt.id ? styles.optionSelected : ''}`}
              onClick={() => setSelected(selected === opt.id ? null : opt.id)}
              aria-pressed={selected === opt.id}
            >
              <p className={styles.optionTitle}>{opt.title}</p>
              <p className={styles.optionDesc}>{opt.desc}</p>
            </button>
          ))}

          {/* Free text */}
          <div className={styles.freeTextWrap}>
            <label className={styles.freeLabel} htmlFor="custom-answer">Otra respuesta</label>
            <textarea
              id="custom-answer"
              className={styles.freeInput}
              placeholder="Escribe aquí..."
              value={custom}
              onChange={e => setCustom(e.target.value)}
              rows={3}
            />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <button
          className={styles.btnPrimary}
          onClick={handleNext}
          disabled={!selected && !custom.trim()}
        >
          {isLastStep ? (selected === null && !custom.trim() ? 'Continuar' : 'Seguir profundizando') : 'Continuar'}
        </button>
        {isLastStep && (
          <button className={styles.btnSecondary} onClick={() => navigate('/registro/resumen')}>
            Terminar ejercicio
          </button>
        )}
        {!isLastStep && (
          <button className={styles.btnSecondary} onClick={() => stepNum > 1 ? navigate(`/registro/preguntas-guiadas/${stepNum - 1}`) : navigate('/registro/elegir-modo')}>
            Atrás
          </button>
        )}
        <p className={styles.step}>Pregunta {stepNum} de {QUESTIONS.length}</p>
      </footer>

      <BottomNav />
    </div>
  )
}
