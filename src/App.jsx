import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Microscopy from './pages/Microscopy'
import StagnantWaters from './pages/StagnantWaters'
import SpongesCnidaria from './pages/SpongesCnidaria'
import Fish from './pages/Fish'
import Amphibians from './pages/Amphibians'
import Reptiles from './pages/Reptiles'
import Mammals from './pages/Mammals'
import Simulations from './pages/Simulations'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/microscopy" element={<Microscopy />} />
          <Route path="/stagnant-waters" element={<StagnantWaters />} />
          <Route path="/sponges-cnidaria" element={<SpongesCnidaria />} />
          <Route path="/fish" element={<Fish />} />
          <Route path="/amphibians" element={<Amphibians />} />
          <Route path="/reptiles" element={<Reptiles />} />
          <Route path="/mammals" element={<Mammals />} />
          <Route path="/simulations" element={<Simulations />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
