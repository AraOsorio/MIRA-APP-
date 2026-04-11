import { useState } from 'react'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './Privacidad.module.css'

export function Privacidad() {
  const [biometria, setBiometria] = useState(true)

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Tus pensamientos<br />son solo tuyos.</h1>
          <p className={styles.subtitle}>
            En Mira nos tomamos tu privacidad en serio. Diseñamos cada función para que tú tengas el control total.
          </p>
        </div>

        {/* Seguridad */}
        <div className={styles.sectionGroup}>
          <p className={styles.sectionLabel}>SEGURIDAD DE LA APP</p>
          <div className={styles.card}>
            <div className={styles.cardInfo}>
              <p className={styles.cardTitle}>Bloqueo con biometría</p>
              <p className={styles.cardDesc}>Usa FaceID o huella digital para entrar.</p>
            </div>
            <button
              role="switch"
              aria-checked={biometria}
              className={`${styles.toggle} ${biometria ? styles.toggleOn : ''}`}
              onClick={() => setBiometria(!biometria)}
            >
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </div>

        {/* Datos */}
        <div className={styles.sectionGroup}>
          <p className={styles.sectionLabel}>TUS DATOS</p>

          <div className={styles.card}>
            <div className={styles.cardIconWrap} style={{ background: '#75daa8' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="3" y="8" width="12" height="9" rx="2" stroke="#002113" strokeWidth="1.5"/>
                <path d="M6 8V5.5a3 3 0 0 1 6 0V8" stroke="#002113" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className={styles.cardInfo}>
              <p className={styles.cardTitle}>Cifrado de extremo a extremo</p>
              <div className={styles.activeBadge}>
                <span className={styles.activeDot} />
                <span className={styles.activeLabel}>Activo</span>
              </div>
            </div>
          </div>

          <button className={styles.card} style={{ cursor: 'pointer' }} onClick={() => {}}>
            <div className={styles.cardIconWrap} style={{ background: 'var(--color-purple-bg)' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M9 2v10M5 8l4 4 4-4M3 16h12" stroke="#100069" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className={styles.cardInfo}>
              <p className={styles.cardTitle}>Descargar mis datos</p>
              <p className={styles.cardDesc}>Obtén una copia de tu actividad.</p>
            </div>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" className={styles.chevron}>
              <path d="M1 1L6 6L1 11" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Eliminar cuenta */}
        <div className={styles.dangerSection}>
          <button className={styles.btnDanger}>
            Eliminar mi cuenta y registros
          </button>
          <p className={styles.dangerNote}>
            Esta acción es permanente y borrará todo tu historial de bienestar. No se puede deshacer.
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
