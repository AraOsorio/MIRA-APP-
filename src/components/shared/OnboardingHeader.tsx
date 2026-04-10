import styles from './OnboardingHeader.module.css'

interface OnboardingHeaderProps {
  step: number
  totalSteps: number
  label?: string
  onBack?: () => void
}

export function OnboardingHeader({ step, totalSteps, label, onBack }: OnboardingHeaderProps) {
  const progress = step / totalSteps

  return (
    <div className={styles.header}>
      <div className={styles.inner}>
        <button
          className={styles.backBtn}
          onClick={onBack}
          aria-label="Volver"
          disabled={!onBack}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 13L5 8L10 3" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className={styles.progressWrap}>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progress * 100}%` }}
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={totalSteps}
            />
          </div>
        </div>

        <span className={styles.stepLabel}>
          {label ?? `${step} de ${totalSteps}`}
        </span>
      </div>
    </div>
  )
}
