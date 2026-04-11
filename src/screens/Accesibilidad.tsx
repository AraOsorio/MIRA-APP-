import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './Accesibilidad.module.css'

const TEXT_SIZES = ['Pequeño', 'Normal', 'Grande']
const BG_OPTIONS = [
  { id: 'white',  label: 'Blanco',   color: '#ffffff' },
  { id: 'beige',  label: 'Beige',    color: '#f5f0e8' },
  { id: 'gray',   label: 'Gris',     color: '#e8e6df' },
]

export function Accesibilidad() {
  const navigate = useNavigate()
  const [textSize, setTextSize] = useState(1)
  const [bgOption, setBgOption] = useState('white')
  const [lineSpacing, setLineSpacing] = useState(true)
  const [reducirAnim, setReducirAnim] = useState(false)
  const [transiciones, setTransiciones] = useState(true)
  const [altoContraste, setAltoContraste] = useState(false)
  const [reducirColores, setReducirColores] = useState(false)
  const [calmaModo, setCalmaModo] = useState(false)

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <div className={styles.titleBar}>
        <h1 className={styles.title}>Preferencias de accesibilidad</h1>
      </div>

      <main className={styles.main}>
        <p className={styles.intro}>
          Personaliza Mira para que se sienta cómoda para ti. Todos los cambios se aplican de inmediato.
        </p>

        {/* Modo Calma Total */}
        <section className={`${styles.calmCard} ${calmaModo ? styles.calmActive : ''}`}>
          <div className={styles.calmIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="var(--color-green-mid)" strokeWidth="2"/>
              <path d="M8 12c1 2.5 2 3.5 4 3.5s3-1 4-3.5" stroke="var(--color-green-mid)" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 6v2M8.5 7.5l1.4 1.4M15.5 7.5l-1.4 1.4" stroke="var(--color-green-mid)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className={styles.calmBody}>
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
          <p className={styles.sectionLabel}>LECTURA Y TEXTO</p>

          <div className={styles.settingRow}>
            <p className={styles.settingLabel}>Tamaño de texto</p>
            <div className={styles.sliderWrap}>
              <input type="range" min={0} max={2} step={1} value={textSize}
                onChange={e => setTextSize(Number(e.target.value))}
                className={styles.slider} aria-label="Tamaño de texto" />
              <div className={styles.sliderLabels}>
                {TEXT_SIZES.map((s, i) => (
                  <span key={s} className={i === textSize ? styles.sliderActive : ''}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.settingRow}>
            <p className={styles.settingLabel}>Fondo del área de escritura</p>
            <div className={styles.bgOptions}>
              {BG_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  className={`${styles.bgBtn} ${bgOption === opt.id ? styles.bgBtnActive : ''}`}
                  style={{ background: opt.color }}
                  onClick={() => setBgOption(opt.id)}
                  aria-pressed={bgOption === opt.id}
                  aria-label={opt.label}
                />
              ))}
            </div>
          </div>

          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Espaciado entre líneas ampliado</span>
            <button role="switch" aria-checked={lineSpacing}
              className={`${styles.toggle} ${lineSpacing ? styles.toggleOn : ''}`}
              onClick={() => setLineSpacing(!lineSpacing)}>
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </section>

        {/* Animaciones */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>MOVIMIENTO Y ANIMACIONES</p>

          <div className={styles.toggleRow}>
            <div className={styles.toggleInfo}>
              <span className={styles.settingLabel}>Reducir animaciones</span>
              <span className={styles.settingDesc}>Recomendado si las animaciones te generan incomodidad.</span>
            </div>
            <button role="switch" aria-checked={reducirAnim}
              className={`${styles.toggle} ${reducirAnim ? styles.toggleOn : ''}`}
              onClick={() => setReducirAnim(!reducirAnim)}>
              <span className={styles.toggleThumb} />
            </button>
          </div>

          <div className={styles.toggleRow}>
            <span className={styles.settingLabel}>Transiciones suaves</span>
            <button role="switch" aria-checked={transiciones}
              className={`${styles.toggle} ${transiciones ? styles.toggleOn : ''}`}
              onClick={() => setTransiciones(!transiciones)}>
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </section>

        {/* Color y contraste */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>COLOR Y CONTRASTE</p>

          <div className={styles.toggleRow}>
            <div className={styles.toggleInfo}>
              <span className={styles.settingLabel}>Modo alto contraste</span>
              <span className={styles.settingDesc}>Aumenta el contraste entre texto y fondo.</span>
            </div>
            <button role="switch" aria-checked={altoContraste}
              className={`${styles.toggle} ${altoContraste ? styles.toggleOn : ''}`}
              onClick={() => setAltoContraste(!altoContraste)}>
              <span className={styles.toggleThumb} />
            </button>
          </div>

          <div className={styles.toggleRow}>
            <div className={styles.toggleInfo}>
              <span className={styles.settingLabel}>Reducir colores</span>
              <span className={styles.settingDesc}>Muestra la app en tonos neutros.</span>
            </div>
            <button role="switch" aria-checked={reducirColores}
              className={`${styles.toggle} ${reducirColores ? styles.toggleOn : ''}`}
              onClick={() => setReducirColores(!reducirColores)}>
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerNote}>
          Puedes volver a editar tus preferencias de accesibilidad desde tu Perfil.
        </p>
        <button className={styles.btnPrimary} onClick={() => navigate('/perfil')}>Guardar</button>
        <button className={styles.btnSecondary} onClick={() => navigate('/perfil')}>Volver</button>
      </footer>

      <BottomNav />
    </div>
  )
}
