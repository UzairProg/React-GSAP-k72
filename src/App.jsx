import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence.jsx'
import Projects from './pages/Projects'
import Navbar from './components/Navigation/Navbar.jsx'
import NavbarFull from './components/Navigation/NavbarFull.jsx'

function App() {
  return (
    <div className='h-screen w-screen'>
      <Navbar />
      <NavbarFull />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  )
}

export default App