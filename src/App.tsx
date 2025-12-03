import { Routes, Route, Navigate } from 'react-router-dom'
import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/contact" replace />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/contact" replace />} />
    </Routes>
  )
}

export default App