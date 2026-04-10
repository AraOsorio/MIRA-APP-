import { useNavigate, useLocation } from 'react-router-dom'
import styles from './BottomNav.module.css'

const TABS = [
  {
    key: 'home',
    label: 'Refugio',
    path: '/home',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 8.5L10 2.5L17 8.5V17.5H12.5V12.5H7.5V17.5H3V8.5Z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={active ? 0 : 1.5}
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: 'diario',
    label: 'Diario',
    path: '/registro/elegir-modo',
    icon: (active: boolean) => (
      <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="16" height="14" rx="2.5"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={active ? 0 : 1.5}
        />
        <path d="M5 5h8M5 8.5h8M5 12h5" stroke={active ? 'white' : 'currentColor'} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'perfil',
    label: 'Perfil',
    path: '/perfil',
    icon: (_active: boolean) => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M1.5 14.5C1.5 11.74 4.46 9.5 8 9.5s6.5 2.24 6.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const activeKey =
    pathname.startsWith('/registro') || pathname.startsWith('/metas') ? 'diario' :
    pathname.startsWith('/perfil') ? 'perfil' :
    'home'

  return (
    <nav className={styles.nav} aria-label="Navegación principal">
      {TABS.map(tab => {
        const active = activeKey === tab.key
        return (
          <button
            key={tab.key}
            className={`${styles.item} ${active ? styles.active : ''}`}
            onClick={() => navigate(tab.path)}
            aria-current={active ? 'page' : undefined}
          >
            {tab.icon(active)}
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
