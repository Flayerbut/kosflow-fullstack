import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import KerangkaAuth from '../components/KerangkaAuth'
import { useAuth } from '../context/AuthContext'

const kelasInput =
  'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200'

function Masuk() {
  const { user, masuk } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [tampilkan, setTampilkan] = useState(false)
  const [pesanError, setPesanError] = useState('')
  const [sibuk, setSibuk] = useState(false)

  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!email.trim() || !password) {
      setPesanError('Email dan password wajib diisi.')
      return
    }

    setPesanError('')
    setSibuk(true)
    try {
      await masuk(email.trim(), password)
    } catch (error) {
      setPesanError(
        error instanceof TypeError
          ? 'Tidak bisa terhubung ke server. Pastikan backend berjalan.'
          : error.message
      )
      setSibuk(false)
    }
  }

  return (
    <KerangkaAuth judul="Masuk" subjudul="Masuk untuk mengelola keuangan kos Anda.">
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div>
          <label htmlFor="email" className="mb-1 block font-semibold text-teal-900">Email</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={kelasInput}
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block font-semibold text-teal-900">Password</label>
          <input
            type={tampilkan ? 'text' : 'password'}
            id="password"
            autoComplete="current-password"
            placeholder="Password Anda"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={kelasInput}
          />
          <label className="mt-2 flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={tampilkan}
              onChange={(e) => setTampilkan(e.target.checked)}
            />
            Tampilkan password
          </label>
        </div>

        {pesanError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {pesanError}
          </p>
        )}

        <button
          type="submit"
          disabled={sibuk}
          className="w-full rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
        >
          {sibuk ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-600">
        Belum punya akun?{' '}
        <Link to="/daftar" className="font-semibold text-teal-700 hover:underline">
          Daftar
        </Link>
      </p>
    </KerangkaAuth>
  )
}

export default Masuk