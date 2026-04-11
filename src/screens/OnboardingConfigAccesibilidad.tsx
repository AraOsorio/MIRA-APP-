import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import styles from './OnboardingConfigAccesibilidad.module.css'

export function OnboardingConfigAccesibilidad() {
  const navigate = useNavigate()
  const [textSize, setTextSize] = useState(1) // 0=small, 1=normal, 2=large
  const [reducirAnimaciones, setReducirAnimaciones] = useState(false)
  const [transicionSuaves, setTransicionSuaves] = useState(true)
  const [altoContraste, setAltoContraste] = useState(false)
  const [reducirColores, setReducirColores] = useState(false)
  const [lineSpacing, setLineSpacing] = useState(false)
  const [calmaModo, setCalmaModo] = useState(false)

  const TEXT_SIZES = ['Pequeño', 'Normal', 'Grande']

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader step={1} totalSteps={4} onBack={() => navigate('/onboarding/accesibilidad')} />

      <main className={styles.main}>
        <div className={styles.titleBar}>
          <h1 className={styles.title}>Preferencias de accesibilidad</h1>
          <p className={styles.intro}>
            Personaliza Mira para que se sienta cómoda para ti. Todos los cambios se aplican de inmediato.
          </p>
        </div>

        {/* Modo Calma Total */}
        <section className={`${styles.calmCard} ${calmaModo ? styles.calmActive : ''}`}>
          <div className={styles.calmIconWrap}>
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" aria-hidden="true">
              <circle cx="12.5" cy="12.5" r="10" stroke="var(--color-green-mid)" strokeWidth="2"/>
              <path d="M8 12.5C9 15 10.5 16.5 12.5 16.5s3.5-1.5 4.5-4" stroke="var(--color-green-mid)" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12.5 7V9M8.5 8.5L10 10M16.5 8.5L15 10" stroke="var(--color-green-mid)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className={styles.calmText}>
            <p className={styles.calmTitle}>Modo Calma Total</p>
            <p className={styles.calmDesc}>Sin animaciones, sin colores intensos, solo texto y espacio.</p>
          </div>
          <button
            className={`${styles.calmBtn} ${calmaModo ? styles.calmBtnOff : ''}`}
            onClick={() => setCalmaModo(!calmaModo)}
          >
            {calmaModo ? 'Desactivar' : 'Activar'}
          </button>
        </section>

        {/* Lectura y texto */}
        <section className={styles.section}>
          <p className={styles.sectionTitle}>LECTURA Y TEXTO</p>
          <div className={styles.sectionBody}>
            {/* Text size slider */}
            <div className={styles.settingRow}>
              <p className={styles.settingLabel}>Tamaño de texto</p>
              <div className={styles.sliderWrap}>
                <input
                  type="range"
                  min={0} max={2} step={1}
                  value={textSize}
                  onChange={e => setTextSize(Number(e.target.value))}
                  className={styles.slider}
                  aria-label="Tamaño de texto"
                />
                <div className={styles.sliderLabels}>
                  {TEXT_SIZES.map((s, i) => (
                    <span key={s} className={i === textSize ? styles.sliderLabelActive : ''}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
            {/* Line spacing */}
            <div className={styles.toggleRow}>
              <span className={styles.settingLabel}>Espaciado entre líneas ampliado</span>
              <button
                role="switch"
                aria-checked={lineSpacing}
                className={`${styles.toggle} ${lineSpacing ? styles.toggleOn : ''}`}
                onClick={() => setLineSpacing(!lineSpacing)}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
          </div>
        </section>

        {/* Movimiento */}
        <section className={styles.section}>
          <p className={styles.sectionTitle}>MOVIMIENTO Y ANIMACIONES</p>
          <div className={styles.sectionBody}>
            <div className={styles.toggleRowTall}>
              <div>
                <span className={styles.settingLabel}>Reducir animaciones</span>
                <p className={styles.settingDesc}>Recomendado si las animaciones te generan incomodidad.</p>
              </div>
              <button
                role="switch"
                aria-checked={reducirAnimaciones}
                className={`${styles.toggle} ${reducirAnimaciones ? styles.toggleOn : ''}`}
                onClick={() => setReducirAnimaciones(!reducirAnimaciones)}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
            <div className={styles.toggleRow}>
              <span className={styles.settingLabel}>Transiciones suaves</span>
              <button
                role="switch"
                aria-checked={transicionSuaves}
                className={`${styles.toggle} ${transicionSuaves ? styles.toggleOn : ''}`}
                onClick={() => setTransicionSuaves(!transicionSuaves)}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
          </div>
        </section>

        {/* Color */}
        <section className={styles.section}>
          <p className={styles.sectionTitle}>COLOR Y CONTRASTE</p>
          <div className={styles.sectionBody}>
            <div className={styles.toggleRowTall}>
              <div>
                <span className={styles.settingLabel}>Modo alto contraste</span>
                <p className={styles.settingDesc}>Aumenta el contraste entre texto y fondo.</p>
              </div>
              <button
                role="switch"
                aria-checked={altoContraste}
                className={`${styles.toggle} ${altoContraste ? styles.toggleOn : ''}`}
                onClick={() => setAltoContraste(!altoContraste)}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
            <div className={styles.toggleRowTall}>
              <div>
                <span className={styles.settingLabel}>Reducir colores</span>
                <p className={styles.settingDesc}>Muestra la app en tonos neutros.</p>
              </div>
              <button
                role="switch"
                aria-checked={reducirColores}
                className={`${styles.toggle} ${reducirColores ? styles.toggleOn : ''}`}
                onClick={() => setReducirColores(!reducirColores)}
              >
                <span className={styles.toggleThumb} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerNote}>
          Puedes volver a editar tus preferencias de accesibilidad desde tu Perfil.
        </p>
        <div className={styles.footerActions}>
          <button className={styles.btnPrimary} onClick={() => navigate('/onboarding/identidad')}>
            Guardar y avanzar
          </button>
          <button className={styles.btnSecondary} onClick={() => navigate('/onboarding/identidad')}>
            Omitir y avanzar
          </button>
        </div>
      </footer>
    </div>
  )
}
