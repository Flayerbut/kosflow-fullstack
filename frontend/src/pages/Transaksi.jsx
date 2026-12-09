import { useState } from 'react'
import FormTransaksi from '../components/FormTransaksi'
import DaftarTransaksi from '../components/DaftarTransaksi'
import StatusMuat from '../components/StatusMuat'

function Transaksi({ status, daftar, pesanError, pesanAksi, onMuatUlang, onTambah, onUbah, onHapus }) {
  const [sedangDiubah, setSedangDiubah] = useState(null)

  function mulaiUbah(transaksi) {
    setSedangDiubah(transaksi)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSimpan(data) {
    if (sedangDiubah) {
      const berhasil = await onUbah(sedangDiubah.id, data)
      if (berhasil) setSedangDiubah(null)
      return berhasil
    }
    return onTambah(data)
  }

  async function handleHapus(id) {
    if (sedangDiubah && sedangDiubah.id === id) setSedangDiubah(null)
    await onHapus(id)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Transaksi</h1>
        <p className="text-sm text-slate-500">Catat pemasukan dan pengeluaran harian</p>
      </div>

      {status !== 'success' ? (
        <StatusMuat status={status} pesanError={pesanError} onCobaLagi={onMuatUlang} />
      ) : (
        <>
          {pesanAksi && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {pesanAksi}
            </p>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div>
              <FormTransaksi
                key={sedangDiubah ? sedangDiubah.id : 'baru'}
                transaksiDiubah={sedangDiubah}
                onSimpan={handleSimpan}
                onBatal={() => setSedangDiubah(null)}
              />
            </div>
            <div className="lg:col-span-2">
              <DaftarTransaksi daftar={daftar} onUbah={mulaiUbah} onHapus={handleHapus} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Transaksi