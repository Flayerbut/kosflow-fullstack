import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Transaksi from './pages/Transaksi'
import { useTransaksi } from './hooks/useTransaksi'

const BATAS_AWAL = {
  Makan: '600000',
  Minuman: '200000',
  Transport: '250000',
  Listrik: '150000',
  Laundry: '150000',
  Lainnya: '200000',
}

const TAGIHAN_AWAL = [
  { id: 101, nama: 'Bayar Kos Bulan 1', tanggalJatuhTempo: '2026-12-01', nominal: 850000, lunas: false },
  { id: 102, nama: 'Bayar Listrik Kos', tanggalJatuhTempo: '2026-12-10', nominal: 100000, lunas: false },
]

function AplikasiPrivat() {
  const transaksi = useTransaksi()
  const [batasAnggaran, setBatasAnggaran] = useState(BATAS_AWAL)
  const [daftarTagihan, setDaftarTagihan] = useState(TAGIHAN_AWAL)

  function handleUbahBatas(kategori, nilaiBaru) {
    setBatasAnggaran({ ...batasAnggaran, [kategori]: nilaiBaru })
  }

  function tambahTagihan(tagihanBaru) {
    setDaftarTagihan([...daftarTagihan, { ...tagihanBaru, id: Date.now() }])
  }

  function toggleLunasTagihan(id) {
    setDaftarTagihan(
      daftarTagihan.map((item) => (item.id === id ? { ...item, lunas: !item.lunas } : item))
    )
  }

  function hapusTagihan(id) {
    setDaftarTagihan(daftarTagihan.filter((item) => item.id !== id))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Dashboard
              daftarTransaksi={transaksi.daftar}
              statusTransaksi={transaksi.status}
              pesanErrorTransaksi={transaksi.pesanError}
              onMuatUlangTransaksi={transaksi.muatUlang}
              batasAnggaran={batasAnggaran}
              onUbahBatas={handleUbahBatas}
              daftarTagihan={daftarTagihan}
              onTambahTagihan={tambahTagihan}
              onToggleLunas={toggleLunasTagihan}
              onHapusTagihan={hapusTagihan}
            />
          }
        />
        <Route
          path="transaksi"
          element={
            <Transaksi
              status={transaksi.status}
              daftar={transaksi.daftar}
              pesanError={transaksi.pesanError}
              pesanAksi={transaksi.pesanAksi}
              onMuatUlang={transaksi.muatUlang}
              onTambah={transaksi.tambah}
              onUbah={transaksi.ubah}
              onHapus={transaksi.hapus}
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default AplikasiPrivat