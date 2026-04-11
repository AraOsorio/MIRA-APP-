import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '../components/shared/AppHeader'
import { OnboardingHeader } from '../components/shared/OnboardingHeader'
import styles from './OnboardingIdentidad.module.css'

export function OnboardingIdentidad() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', correo: '', password: '', confirm: '' })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div className={`${styles.screen} fade-in`}>
      <AppHeader />
      <OnboardingHeader step={2} totalSteps={4} onBack={() => navigate('/onboarding/accesibilidad')} />

      <main className={styles.main}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Dinos, ¿cómo podemos llamarte?</h1>
          <p className={styles.subtitle}>
            Este paso nos ayuda para que este espacio se sienta seguro y personal.
          </p>
        </div>

        <form className={styles.form} onSubmit={e => e.preventDefault()}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej. Mateo"
              value={form.nombre}
              onChange={set('nombre')}
              className={styles.input}
              autoComplete="given-name"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              placeholder="ej. sofía@gmail.com"
              value={form.correo}
              onChange={set('correo')}
              className={styles.input}
              autoComplete="email"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={form.password}
              onChange={set('password')}
              className={styles.input}
              autoComplete="new-password"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="confirm">Repetir Contraseña</label>
            <input
              id="confirm"
              type="password"
              placeholder="Repite tu contraseña"
              value={form.confirm}
              onChange={set('confirm')}
              className={styles.input}
              autoComplete="new-password"
            />
          </div>
        </form>
      </main>

      <footer className={styles.footer}>
        <button className={styles.btnPrimary} onClick={() => navigate('/onboarding/momento')}>
          Guardar y avanzar
        </button>
        <button className={styles.btnSecondary} onClick={() => navigate('/onboarding/accesibilidad')}>
          Volver
        </button>
      </footer>
    </div>
  )
}
