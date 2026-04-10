import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './Accesibilidad.module.css'

export function Accesibilidad() {
  const navigate = useNavigate()
  const [textSize, setTextSize] = useState(1)
  const [lineSpacing, setLineSpacing] = useState(false)
  const [reducirAnim, setReducirAnim] = useState(false)
  const [transiciones, setTransiciones] = useState(true)
  const [altoContraste, setAltoContraste] = useState(false)
  const [reducirColores, setReducirColores] = useState(false)
  const [theme, setTheme] = useState<'claro' | 'oscuro'>('claro')

  const TEXT_SIZES = ['Pequeño', 'Normal', 'Grande']

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Cuenta</h1>
          <p className={styles.subtitle}>Define tus intenciones para la semana y cultiva tu bienestar.</p>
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
          </div>
          <button className={styles.btnSecAction}>Cambiar contraseña</button>
        </section>

        {/* Personalización / Tema */}
        <section className={styles.section}>
          <p className={styles.sectionLabel} style={{ marginBottom: 12 }}>Personalización</p>
          <div className={styles.themeGrid}>
            <button
              className={`${styles.themeCard} ${theme === 'claro' ? styles.themeSelected : ''}`}
              onClick={() => setTheme('claro')}
              aria-pressed={theme === 'claro'}
            >
              <div className={styles.themePreviewLight}>
                <div className={styles.themePreviewBar} />
                <div className={styles.themePreviewBlock} />
                <div className={styles.themePreviewBtns}>
                  <div className={styles.themePreviewBtn} />
                  <div className={styles.themePreviewBtn} />
                </div>
              </div>
              <div className={styles.themeLabel}>
                <span>Modo Claro</span>
                {theme === 'claro' && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6L5 9L10 3" stroke="var(--color-green-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </button>
            <button
              className={`${styles.themeCard} ${theme === 'oscuro' ? styles.themeSelected : ''}`}
              onClick={() => setTheme('oscuro')}
              aria-pressed={theme === 'oscuro'}
            >
              <div className={styles.themePreviewDark}>
                <div className={styles.themePreviewBarDark} />
                <div className={styles.themePreviewBlockDark} />
                <div className={styles.themePreviewBtns}>
                  <div className={styles.themePreviewBtnDark} />
                  <div className={styles.themePreviewBtnDark} />
                </div>
              </div>
              <div className={styles.themeLabel} style={{ color: theme === 'oscuro' ? 'var(--color-text-secondary)' : undefined }}>
                <span>Modo Oscuro</span>
              </div>
            </button>
          </div>
          <div className={styles.autoRow}>
            <div className={styles.autoInfo}>
              <div className={styles.autoIcon}>
                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" aria-hidden="true">
                  <circle cx="11.5" cy="11.5" r="5" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
                  <path d="M11.5 1v2M11.5 20v2M1 11.5h2M20 11.5h2M3.5 3.5l1.4 1.4M18 18l-1.4-1.4M3.5 19.5l1.4-1.4M18 5l-1.4 1.4" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className={styles.settingLabel}>Automático</p>
                <p className={styles.settingDesc}>Sincronizar con el sistema</p>
              </div>
            </div>
            <button className={styles.toggle} aria-checked={false} role="switch">
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </section>

        {/* Accesibilidad */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>LECTURA Y TEXTO</p>
          <div className={styles.settingRow}>
            <p className={styles.settingLabel}>Tamaño de texto</p>
            <div className={styles.sliderWrap}>
              <input type="range" min={0} max={2} step={1} value={textSize}
                onChange={e => setTextSize(Number(e.target.value))} className={styles.slider}/>
              <div className={styles.sliderLabels}>
                {TEXT_SIZES.map((s,i) => (
                  <span key={s} className={i===textSize ? styles.sliderActive : ''}>{s}</span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Espaciado entre líneas ampliado</span>
            <button role="switch" aria-checked={lineSpacing}
              className={`${styles.toggle} ${lineSpacing ? styles.toggleOn : ''}`}
              onClick={() => setLineSpacing(!lineSpacing)}>
              <span className={styles.toggleThumb}/>
            </button>
          </div>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>ANIMACIONES</p>
          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Reducir animaciones</span>
            <button role="switch" aria-checked={reducirAnim}
              className={`${styles.toggle} ${reducirAnim ? styles.toggleOn : ''}`}
              onClick={() => setReducirAnim(!reducirAnim)}>
              <span className={styles.toggleThumb}/>
            </button>
          </div>
          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Transiciones suaves</span>
            <button role="switch" aria-checked={transiciones}
              className={`${styles.toggle} ${transiciones ? styles.toggleOn : ''}`}
              onClick={() => setTransiciones(!transiciones)}>
              <span className={styles.toggleThumb}/>
            </button>
          </div>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>VISIÓN Y COLOR</p>
          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Alto contraste</span>
            <button role="switch" aria-checked={altoContraste}
              className={`${styles.toggle} ${altoContraste ? styles.toggleOn : ''}`}
              onClick={() => setAltoContraste(!altoContraste)}>
              <span className={styles.toggleThumb}/>
            </button>
          </div>
          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Reducir colores</span>
            <button role="switch" aria-checked={reducirColores}
              className={`${styles.toggle} ${reducirColores ? styles.toggleOn : ''}`}
              onClick={() => setReducirColores(!reducirColores)}>
              <span className={styles.toggleThumb}/>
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
