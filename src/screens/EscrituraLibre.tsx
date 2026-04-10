import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './EscrituraLibre.module.css'

const EMOTIONS = [
  { id: 'bien', emoji: '😊', label: 'Bien' },
  { id: 'cansancio', emoji: '😴', label: 'Cansancio' },
  { id: 'tension', emoji: '😤', label: 'Tensión' },
  { id: 'confusion', emoji: '🌀', label: 'Confusión' },
  { id: 'tristeza', emoji: '😢', label: 'Tristeza' },
  { id: 'motivacion', emoji: '🔥', label: 'Motivación' },
]
const MAX_CHARS = 500

export function EscrituraLibre() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [emotion, setEmotion] = useState<string | null>(null)

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>¿Qué tienes en mente?</h1>
          <p className={styles.subtitle}>Escribe lo que quieras, como quieras. Sin reglas.</p>
        </div>

        <AiCard
          text="¿Qué fue lo más lindo que viste hoy?"
          meta="Basado en tu historial · Generado por IA"
          compact
        />

        {/* Writing canvas */}
        <div className={styles.canvas}>
          <textarea
            className={styles.textarea}
            placeholder="Escribe lo que sientas, sin filtros..."
            value={text}
            onChange={e => setText(e.target.value.slice(0, MAX_CHARS))}
            rows={8}
            aria-label="Área de escritura libre"
          />
          <p className={styles.charCount}>{text.length} / {MAX_CHARS} caracteres</p>
        </div>

        {/* Emotion selector */}
        <div className={styles.emotionSection}>
          <p className={styles.emotionLabel}>¿Cómo te sientes ahora?</p>
          <div className={styles.emotionGrid} role="group" aria-label="Seleccionar emoción">
            {EMOTIONS.map(e => (
              <button
                key={e.id}
                className={`${styles.emotionBtn} ${emotion === e.id ? styles.emotionActive : ''}`}
                onClick={() => setEmotion(emotion === e.id ? null : e.id)}
                aria-pressed={emotion === e.id}
              >
                <span className={styles.emotionEmoji} aria-hidden="true">{e.emoji}</span>
                <span className={styles.emotionText}>{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          className={styles.btnSave}
          onClick={() => navigate('/registro/resumen')}
          disabled={!text.trim()}
        >
          Guardar
        </button>
      </main>

      <BottomNav />
    </div>
  )
}
