import styles from './AppHeader.module.css'

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 2C10 2 4 6 4 11C4 14.87 7.13 18 11 18C11 18 11 13 16 10C16 10 12.5 12 11 16C11 16 14.5 13 15.5 9.5C15.5 9.5 16.5 5 10 2Z" fill="var(--color-green-primary)"/>
          </svg>
          <span className={styles.logoText}>MIRA</span>
        </div>
      </div>
    </header>
  )
}
