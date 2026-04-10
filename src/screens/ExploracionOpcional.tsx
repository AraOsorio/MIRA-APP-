import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import { AiCard } from '../components/shared/AiCard'
import styles from './ExploracionOpcional.module.css'

export function ExploracionOpcional() {
  const navigate = useNavigate()
  const [text, setText] = useState('')

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <h1 className={styles.title}>Una última cosa</h1>

        <AiCard
          text="Me encanta que quieras profundizar. Aquí tienes algunas reflexiones adicionales para tu energía de Crecimiento."
          meta="Basado en lo que nos contaste hoy · Generado por IA"
        />

        {/* Deep reflection prompt */}
        <section className={styles.promptCard}>
          <p className={styles.promptQuestion}>
            ¿Hay algo pequeño que puedas hacer hoy por ti misma?
          </p>
          <textarea
            className={styles.promptTextarea}
            placeholder="Escribe tus pensamientos aquí..."
            value={text}
            onChange={e => setText(e.target.value)}
            rows={8}
            aria-label="Reflexión profunda"
          />
        </section>

        <p className={styles.privacy}>
          Tus respuestas se guardan de forma segura en tu diario personal.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.btnPrimary}
            onClick={() => navigate('/registro/resumen')}
          >
            Guardar y terminar
          </button>
          <button className={styles.btnSecondary} onClick={() => navigate(-1)}>
            Volver
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
