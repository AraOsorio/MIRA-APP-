import styles from './AiCard.module.css'

interface AiCardProps {
  label?: string
  text: string
  meta?: string
  compact?: boolean
}

export function AiCard({ label = 'Mira sugiere', text, meta = 'Basado en lo que nos contaste hoy · Generado por IA', compact }: AiCardProps) {
  return (
    <div className={`${styles.card} ${compact ? styles.compact : ''}`} aria-label="Sugerencia de Mira">
      <div className={styles.inner}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2L13.5 8.5L20 11L13.5 13.5L11 20L8.5 13.5L2 11L8.5 8.5L11 2Z" fill="var(--color-purple-icon)"/>
          </svg>
        </div>
        <div className={styles.content}>
          <span className={styles.label}>{label}</span>
          <p className={styles.text}>{text}</p>
          {meta && <p className={styles.meta}>{meta}</p>}
        </div>
      </div>
    </div>
  )
}
