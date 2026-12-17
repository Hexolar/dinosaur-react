import { Route, Routes } from 'react-router-dom'
import DinosaurPage from './pages/DinosaurPage'
import HomePage from './pages/HomePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dinosaurs/:id" element={<DinosaurPage />} />
    </Routes>
  )
}

export default App