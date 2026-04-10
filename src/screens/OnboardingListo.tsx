import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import { AiCard } from '../components/shared/AiCard'
import styles from './OnboardingListo.module.css'

export function OnboardingListo() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader step={4} totalSteps={4} label="¡Listo!" onBack={() => navigate('/onboarding/momento')} />

      <main className={styles.main}>
        {/* Illustration */}
        <div className={styles.heroWrap} aria-hidden="true">
          <div className={styles.heroGlow} />
          <div className={styles.heroCircle}>
            <svg width="67" height="67" viewBox="0 0 67 67" fill="none" aria-hidden="true">
              <path d="M33.5 8C33.5 8 15 20 15 36C15 48.15 25 58 37.5 58C37.5 58 37.5 44 52 34C52 34 43 40 37.5 55C37.5 55 50 45 54 32C54 32 56 16 33.5 8Z" fill="var(--color-green-primary)"/>
              <path d="M33.5 8C33.5 8 27 28 33.5 58" stroke="var(--color-green-primary)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className={styles.heroPurpleDot} />
        </div>

        {/* Text cluster */}
        <div className={styles.textCluster}>
          <h1 className={styles.title}>Todo listo,<br />[Nombre].</h1>
          <p className={styles.subtitle}>
            Gracias por estar aquí. Estamos listos para acompañarte.
          </p>
        </div>

        {/* AI Card */}
        <AiCard
          label="Mira IA"
          text="Hemos personalizado tu experiencia basándonos en tus respuestas."
          meta="Generado por IA"
        />
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/home')}>
          ¡Comencemos!
        </button>
      </footer>
    </div>
  )
}
