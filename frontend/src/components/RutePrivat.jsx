import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RutePrivat({ children }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/masuk" replace />
  }

  return children
}

export default RutePrivat