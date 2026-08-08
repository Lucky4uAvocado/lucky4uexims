import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PageLayout from './components/layout/PageLayout'
import ScrollToTop from './components/ui/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Capabilities from './pages/Capabilities'
import Solutions from './pages/Solutions'
import GlobalReach from './pages/GlobalReach'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/global-reach" element={<GlobalReach />} />
          <Route path="/contact" element={<Contact />} />

          {/* Legacy / Alias Route Redirects */}
          <Route path="/services" element={<Navigate to="/capabilities" replace />} />
          <Route path="/products" element={<Navigate to="/solutions" replace />} />
          <Route path="/clients" element={<Navigate to="/global-reach" replace />} />
          <Route path="/competitive-edge" element={<Navigate to="/about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  )
}

export default App
