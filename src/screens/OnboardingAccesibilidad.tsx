import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import styles from './OnboardingAccesibilidad.module.css'

export function OnboardingAccesibilidad() {
  const navigate = useNavigate()

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader step={1} totalSteps={4} onBack={() => navigate('/onboarding/identidad')} />

      <main className={styles.main}>
        {/* Illustration */}
        <div className={styles.illustrationWrap} aria-hidden="true">
          <div className={styles.illustrationGlow} />
          <div className={styles.illustrationCard}>
            <svg width="120" height="95" viewBox="0 0 120 95" fill="none" aria-hidden="true">
              <circle cx="60" cy="40" r="32" stroke="var(--color-green-primary)" strokeWidth="3"/>
              <path d="M44 40C44 40 50 52 60 52C70 52 76 40 76 40" stroke="var(--color-green-primary)" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="50" cy="34" r="4" fill="var(--color-green-primary)"/>
              <circle cx="70" cy="34" r="4" fill="var(--color-green-primary)"/>
              <path d="M24 75C32 62 45 56 60 56C75 56 88 62 96 75" stroke="var(--color-green-primary)" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <h1 className={styles.title}>
            ¿Te gustaría personalizar la accesibilidad de tu experiencia en Mira?
          </h1>
          <p className={styles.description}>
            Queremos que Mira se sienta cómoda para ti. Puedes ajustar el tamaño del texto, los colores y las animaciones ahora o hacerlo más tarde en la sección de Accesibilidad de tu Perfil.
          </p>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.btnPrimary}
            onClick={() => navigate('/onboarding/config-accesibilidad')}
          >
            Sí, personalizar ahora
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => navigate('/onboarding/momento')}
          >
            No, continuar con el onboarding
          </button>
        </div>
      </main>

      <div className={styles.bottomDecor} aria-hidden="true" />
    </div>
  )
}
