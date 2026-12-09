import { useState, useEffect } from 'react'
import {
  ambilSemuaTransaksi,
  tambahTransaksi,
  ubahTransaksi,
  hapusTransaksi,
} from '../services/transaksiApi'

function terjemahkanError(error) {
  return error instanceof TypeError
    ? 'Tidak bisa terhubung ke server. Pastikan backend berjalan (npm run start:dev di folder backend).'
    : error.message
}

export function useTransaksi() {
  const [status, setStatus] = useState('loading')
  const [daftar, setDaftar] = useState([])
  const [pesanError, setPesanError] = useState('')
  const [pesanAksi, setPesanAksi] = useState('')
  const [percobaan, setPercobaan] = useState(0)

  useEffect(() => {
    let dibatalkan = false

    async function muat() {
      setStatus('loading')
      setPesanError('')
      try {
        const hasil = await ambilSemuaTransaksi()
        if (dibatalkan) return
        setDaftar(hasil)
        setStatus('success')
      } catch (error) {
        if (dibatalkan) return
        setPesanError(terjemahkanError(error))
        setStatus('error')
      }
    }

    muat()

    return () => {
      dibatalkan = true
    }
  }, [percobaan])

  function muatUlang() {
    setPercobaan((n) => n + 1)
  }

  async function tambah(dataBaru) {
    setPesanAksi('')
    try {
      const tersimpan = await tambahTransaksi(dataBaru)
      setDaftar((lama) => [...lama, tersimpan])
      return true
    } catch (error) {
      setPesanAksi(terjemahkanError(error))
      return false
    }
  }

  async function ubah(id, dataBaru) {
    setPesanAksi('')
    try {
      const hasil = await ubahTransaksi(id, dataBaru)
      setDaftar((lama) => lama.map((t) => (t.id === id ? hasil : t)))
      return true
    } catch (error) {
      setPesanAksi(terjemahkanError(error))
      return false
    }
  }

  async function hapus(id) {
    setPesanAksi('')
    try {
      await hapusTransaksi(id)
      setDaftar((lama) => lama.filter((t) => t.id !== id))
    } catch (error) {
      setPesanAksi(terjemahkanError(error))
    }
  }

  return { status, daftar, pesanError, pesanAksi, muatUlang, tambah, ubah, hapus }
}