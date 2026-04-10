import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import styles from './OnboardingMomento.module.css'

const OPTIONS = [
  { id: 'stress', title: 'Reducir el estrés', desc: 'Encuentra calma en momentos de agobio.' },
  { id: 'focus', title: 'Mejorar mi enfoque', desc: 'Prioriza lo importante sin distracciones.' },
  { id: 'express', title: 'Solo quiero expresarme', desc: 'Un espacio libre para tus pensamientos.' },
  { id: 'wellbeing', title: 'Seguimiento de mi bienestar', desc: 'Observa tus patrones y evolución diaria.' },
]

export function OnboardingMomento() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('stress')

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader step={3} totalSteps={4} onBack={() => navigate('/onboarding/accesibilidad')} />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>¿Qué te trae a Mira hoy?</h1>
          <p className={styles.subtitle}>
            Este paso nos ayuda a personalizar tu experiencia desde el primer día.
          </p>
        </div>

        <div className={styles.optionsLabel}>¿Qué buscas en mira?</div>

        <div className={styles.options}>
          {OPTIONS.map(opt => (
            <button
              key={opt.id}
              className={`${styles.optionCard} ${selected === opt.id ? styles.optionSelected : ''}`}
              onClick={() => setSelected(opt.id)}
              aria-pressed={selected === opt.id}
            >
              <p className={styles.optionTitle}>{opt.title}</p>
              <p className={styles.optionDesc}>{opt.desc}</p>
            </button>
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/onboarding/listo')}>
          Siguiente
        </button>
        <button className={styles.btnSecondary} onClick={() => navigate('/onboarding/accesibilidad')}>
          Volver
        </button>
      </footer>
    </div>
  )
}
