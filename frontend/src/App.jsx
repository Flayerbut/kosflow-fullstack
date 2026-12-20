import { Routes, Route } from 'react-router-dom'
import RutePrivat from './components/RutePrivat'
import AplikasiPrivat from './AplikasiPrivat'
import Masuk from './pages/Masuk'
import Daftar from './pages/Daftar'

function App() {
  return (
    <Routes>
      <Route path="/masuk" element={<Masuk />} />
      <Route path="/daftar" element={<Daftar />} />
      <Route
        path="/*"
        element={
          <RutePrivat>
            <AplikasiPrivat />
          </RutePrivat>
        }
      />
    </Routes>
  )
}

export default App