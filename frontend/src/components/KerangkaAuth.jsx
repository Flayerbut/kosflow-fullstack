import { Wallet } from 'lucide-react'

function KerangkaAuth({ judul, subjudul, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 text-slate-800">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Wallet size={22} />
          </div>
          <p className="text-2xl font-extrabold">KosFlow</p>
        </div>

        <div className="rounded-xl border border-teal-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-bold text-teal-800">{judul}</h1>
          <p className="mb-5 mt-1 text-sm text-gray-500">{subjudul}</p>
          {children}
        </div>
      </div>
    </div>
  )
}

export default KerangkaAuth