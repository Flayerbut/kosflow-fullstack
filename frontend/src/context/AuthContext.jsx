import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { daftarAkun, masukAkun } from '../services/authApi'
import { ambilToken, ambilUser, hapusSesi, simpanSesi } from '../services/sesi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (ambilToken() ? ambilUser() : null))

  useEffect(() => {
    function sesiBerakhir() {
      setUser(null)
    }
    window.addEventListener('kosflow:sesi-berakhir', sesiBerakhir)
    return () => window.removeEventListener('kosflow:sesi-berakhir', sesiBerakhir)
  }, [])

  const masuk = useCallback(async (email, password) => {
    const hasil = await masukAkun({ email, password })
    simpanSesi(hasil.accessToken, hasil.user)
    setUser(hasil.user)
  }, [])

  const daftar = useCallback(
    async (nama, email, password) => {
      await daftarAkun({ nama, email, password })
      await masuk(email, password)
    },
    [masuk]
  )

  const keluar = useCallback(() => {
    hapusSesi()
    setUser(null)
  }, [])

  const nilai = useMemo(() => ({ user, masuk, daftar, keluar }), [user, masuk, daftar, keluar])

  return <AuthContext.Provider value={nilai}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const konteks = useContext(AuthContext)
  if (!konteks) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider')
  }
  return konteks
}