import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './Cuenta.module.css'

export function Cuenta() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState<'claro' | 'oscuro'>('claro')
  const [autoTheme, setAutoTheme] = useState(false)

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Cuenta</h1>
          <p className={styles.subtitle}>Administra tu información personal y apariencia.</p>
        </div>

        {/* MI CUENTA */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>MI CUENTA</p>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Nombre completo</label>
              <div className={styles.fieldInput}>
                <span>Sofía García</span>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Correo electrónico</label>
              <div className={styles.fieldInput}>
                <span>sofia@email.com</span>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Contraseña</label>
              <div className={styles.fieldInput}>
                <span className={styles.password}>•••••••••••••••••••</span>
              </div>
            </div>
          </div>
          <button className={styles.btnSecAction}>Cambiar contraseña</button>
        </section>

        {/* PERSONALIZACIÓN */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>PERSONALIZACIÓN</p>

          <div className={styles.themeGrid}>
            {/* Modo Claro */}
            <button
              className={`${styles.themeCard} ${theme === 'claro' ? styles.themeSelected : ''}`}
              onClick={() => setTheme('claro')}
              aria-pressed={theme === 'claro'}
            >
              <div className={styles.themePreviewLight}>
                <div className={styles.previewBar} />
                <div className={styles.previewBlock} />
                <div className={styles.previewBtns}>
                  <div className={styles.previewBtn} />
                  <div className={styles.previewBtn} />
                </div>
              </div>
              <div className={styles.themeLabel}>
                <span>Modo Claro</span>
                {theme === 'claro' && (
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M2 6.5L5.5 10L11 3" stroke="var(--color-green-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </button>

            {/* Modo Oscuro */}
            <button
              className={`${styles.themeCard} ${theme === 'oscuro' ? styles.themeSelected : ''}`}
              onClick={() => setTheme('oscuro')}
              aria-pressed={theme === 'oscuro'}
            >
              <div className={styles.themePreviewDark}>
                <div className={styles.previewBarDark} />
                <div className={styles.previewBlockDark} />
                <div className={styles.previewBtns}>
                  <div className={styles.previewBtnDark} />
                  <div className={styles.previewBtnDark} />
                </div>
              </div>
              <div className={styles.themeLabel}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Modo Oscuro</span>
                {theme === 'oscuro' && (
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M2 6.5L5.5 10L11 3" stroke="var(--color-green-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </button>
          </div>

          {/* Automático */}
          <div className={styles.autoRow}>
            <div className={styles.autoInfo}>
              <div className={styles.autoIcon}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="4" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
                  <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.1 4.1l1.4 1.4M14.5 14.5l-1.4-1.4M4.1 15.9l1.4-1.4M14.5 5.5L13.1 6.9" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className={styles.autoLabel}>Automático</p>
                <p className={styles.autoDesc}>Sincronizar con el sistema</p>
              </div>
            </div>
            <button
              role="switch"
              aria-checked={autoTheme}
              className={`${styles.toggle} ${autoTheme ? styles.toggleOn : ''}`}
              onClick={() => setAutoTheme(!autoTheme)}
            >
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/perfil')}>Guardar</button>
        <button className={styles.btnSec} onClick={() => navigate('/perfil')}>Volver</button>
      </footer>

      <BottomNav />
    </div>
  )
}
