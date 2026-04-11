import { useState } from 'react'
import { AppHeader } from '../components/shared/AppHeader'
import { BottomNav } from '../components/shared/BottomNav'
import styles from './Ayuda.module.css'

const FAQS = [
  {
    q: '¿Cómo protege Mira mi privacidad?',
    a: 'Tu privacidad es nuestra prioridad. Mira utiliza cifrado local de extremo a extremo para tus registros. Nadie, ni siquiera nuestro equipo, puede leer tus entradas.',
    iconBg: '#b1f0ce',
    iconColor: 'var(--color-green-primary)',
    answerBg: 'transparent',
  },
  {
    q: '¿Qué es el Modo Calma Total?',
    a: 'Es una configuración diseñada para reducir la sobrecarga sensorial. Desactiva animaciones, reduce el contraste de colores y simplifica la interfaz para una experiencia más tranquila.',
    iconBg: '#b1f0ce',
    iconColor: 'var(--color-green-primary)',
    answerBg: 'transparent',
  },
  {
    q: '¿Cómo genera la IA las sugerencias?',
    a: 'Nuestra IA analiza de forma privada las palabras clave de tus registros previos. Identifica patrones en tu bienestar para ofrecerte ideas de autocuidado personalizadas que realmente resuenen con tu estado actual.',
    iconBg: 'var(--color-purple-bg)',
    iconColor: 'var(--color-purple-icon)',
    answerBg: 'var(--color-purple-bg)',
  },
  {
    q: '¿Puedo usar la app sin internet?',
    a: 'Sí. Puedes realizar todos tus registros diarios sin conexión. Las sugerencias de IA se actualizarán automáticamente cuando vuelvas a conectarte.',
    iconBg: '#b1f0ce',
    iconColor: 'var(--color-green-primary)',
    answerBg: 'transparent',
  },
  {
    q: '¿Cómo cambio mi meta diaria?',
    a: '',
    steps: [
      'Ve a tu Perfil (icono a la derecha).',
      'Toca en Cuenta y Apariencia.',
      'Selecciona Mis Metas para ajustar tus objetivos.',
    ],
    iconBg: '#b1f0ce',
    iconColor: 'var(--color-green-primary)',
    answerBg: 'transparent',
  },
]

export function Ayuda() {
  const [open, setOpen] = useState<number | null>(2)
  const [search, setSearch] = useState('')

  const filtered = FAQS.filter(f =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    (f.a && f.a.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>¿En qué podemos<br />ayudarte hoy?</h1>
          <div className={styles.searchWrap}>
            <div className={styles.searchBar}>
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Busca un tema..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                aria-label="Buscar en ayuda"
              />
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={styles.searchIcon}>
                <circle cx="7.5" cy="7.5" r="5.5" stroke="var(--color-text-placeholder)" strokeWidth="1.5"/>
                <path d="M12 12L16 16" stroke="var(--color-text-placeholder)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.faqList} role="list">
          {filtered.map((faq) => {
            const realIdx = FAQS.indexOf(faq)
            const isOpen = open === realIdx
            return (
              <div key={realIdx} className={styles.faqItem} role="listitem">
                <button
                  className={styles.faqBtn}
                  onClick={() => setOpen(isOpen ? null : realIdx)}
                  aria-expanded={isOpen}
                >
                  <div className={styles.faqIcon} style={{ background: faq.iconBg }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="5.5" stroke={faq.iconColor} strokeWidth="1.5"/>
                      <path d="M7 4.5v3l2 1.5" stroke={faq.iconColor} strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span className={styles.faqQuestion}>{faq.q}</span>
                  <svg
                    width="12" height="8" viewBox="0 0 12 8" fill="none"
                    className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ''}`}
                    aria-hidden="true"
                  >
                    <path d="M1 1L6 6L11 1" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {isOpen && (
                  <div
                    className={styles.faqAnswer}
                    style={faq.answerBg !== 'transparent' ? { background: faq.answerBg } : undefined}
                  >
                    {faq.a && <p className={styles.faqAnswerText}>{faq.a}</p>}
                    {faq.steps && (
                      <div className={styles.stepsList}>
                        <p className={styles.faqAnswerText}>Sigue estos pasos dentro de la aplicación:</p>
                        <ol className={styles.orderedList}>
                          {faq.steps.map((step, stepIdx) => (
                            <li key={stepIdx} className={styles.orderedItem}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
