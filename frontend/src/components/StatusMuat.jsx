import { LoaderCircle, TriangleAlert } from 'lucide-react'

function StatusMuat({ status, pesanError, onCobaLagi }) {
  if (status === 'loading') {
    return (
      <div role="status" className="flex items-center justify-center gap-2 py-16 text-gray-500">
        <LoaderCircle size={20} className="animate-spin" />
        <span>Memuat data transaksi...</span>
      </div>
    )
  }

  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <TriangleAlert size={28} className="mx-auto mb-2 text-red-600" />
      <p className="font-semibold text-red-700">Gagal memuat data transaksi</p>
      <p className="mt-1 text-sm text-red-600">{pesanError}</p>
      <button
        type="button"
        onClick={onCobaLagi}
        className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
      >
        Coba Lagi
      </button>
    </div>
  )
}

export default StatusMuat