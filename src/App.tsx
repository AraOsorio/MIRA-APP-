import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Welcome } from './components/Welcome'
import { Home } from './components/Home'
import { OnboardingAccesibilidad } from './screens/OnboardingAccesibilidad'
import { OnboardingConfigAccesibilidad } from './screens/OnboardingConfigAccesibilidad'
import { OnboardingIdentidad } from './screens/OnboardingIdentidad'
import { OnboardingMomento } from './screens/OnboardingMomento'
import { OnboardingListo } from './screens/OnboardingListo'
import { ElegirModo } from './screens/ElegirModo'
import { CargaIA } from './screens/CargaIA'
import { EscrituraLibre } from './screens/EscrituraLibre'
import { PreguntaGuiada } from './screens/PreguntaGuiada'
import { ExploracionOpcional } from './screens/ExploracionOpcional'
import { ResumenEjercicio } from './screens/ResumenEjercicio'
import { GestionMetas } from './screens/GestionMetas'
import { CrearMeta } from './screens/CrearMeta'
import { MetaGuardada } from './screens/MetaGuardada'
import { Perfil } from './screens/Perfil'
import { Accesibilidad } from './screens/Accesibilidad'
import { Cuenta } from './screens/Cuenta'
import { Escalas } from './screens/Escalas'
import { Privacidad } from './screens/Privacidad'
import { Ayuda } from './screens/Ayuda'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/onboarding/identidad" element={<OnboardingIdentidad />} />
        <Route path="/onboarding/accesibilidad" element={<OnboardingAccesibilidad />} />
        <Route path="/onboarding/config-accesibilidad" element={<OnboardingConfigAccesibilidad />} />
        <Route path="/onboarding/momento" element={<OnboardingMomento />} />
        <Route path="/onboarding/listo" element={<OnboardingListo />} />
        <Route path="/registro/elegir-modo" element={<ElegirModo />} />
        <Route path="/registro/carga-ia" element={<CargaIA />} />
        <Route path="/registro/escritura-libre" element={<EscrituraLibre />} />
        <Route path="/registro/preguntas-guiadas/:step" element={<PreguntaGuiada />} />
        <Route path="/registro/exploracion" element={<ExploracionOpcional />} />
        <Route path="/registro/resumen" element={<ResumenEjercicio />} />
        <Route path="/metas" element={<GestionMetas />} />
        <Route path="/metas/crear" element={<CrearMeta />} />
        <Route path="/metas/guardada" element={<MetaGuardada />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/perfil/cuenta" element={<Cuenta />} />
        <Route path="/perfil/accesibilidad" element={<Accesibilidad />} />
        <Route path="/perfil/privacidad" element={<Privacidad />} />
        <Route path="/perfil/ayuda" element={<Ayuda />} />
        <Route path="/registro/escalas" element={<Escalas />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
