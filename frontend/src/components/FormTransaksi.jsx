import { useState } from 'react'
import { formatInputRibuan, ambilAngka } from '../utils/transaksi'

const FORM_KOSONG = {
    tanggal: '',
    jenis: 'pengeluaran',
    kategori: '',
    nominal: '',
    metode: 'Tunai',
    catatan: '',
}

const KATEGORI = ['Kiriman orang tua', 'Freelance', 'Makan', 'Minuman', 'Listrik', 'Laundry', 'Transport', 'Lainnya']

const kelasInput =
    'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200'

function formAwal(transaksi) {
    if (!transaksi) return FORM_KOSONG
    return {
        tanggal: transaksi.tanggal,
        jenis: transaksi.jenis,
        kategori: transaksi.kategori,
        nominal: formatInputRibuan(transaksi.nominal),
        metode: transaksi.metode,
        catatan: transaksi.catatan || '',
    }
}

function FormTransaksi({ transaksiDiubah, onSimpan, onBatal }) {
    const mengubah = Boolean(transaksiDiubah)
    const [form, setForm] = useState(() => formAwal(transaksiDiubah))
    const [pesanError, setPesanError] = useState('')
    const [sibuk, setSibuk] = useState(false)

    function handleChange(e) {
        const { name, value } = e.target
        const nilaiBaru = name === 'nominal' ? formatInputRibuan(value) : value
        setForm({ ...form, [name]: nilaiBaru })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        if (!form.tanggal || !form.kategori || ambilAngka(form.nominal) <= 0) {
            setPesanError('Tanggal, kategori, dan nominal (lebih dari 0) wajib diisi.')
            return
        }

        setPesanError('')
        setSibuk(true)
        const berhasil = await onSimpan({
            tanggal: form.tanggal,
            jenis: form.jenis,
            kategori: form.kategori,
            nominal: ambilAngka(form.nominal),
            metode: form.metode,
            catatan: form.catatan.trim(),
        })
        setSibuk(false)

        if (berhasil && !mengubah) {
            setForm(FORM_KOSONG)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold text-teal-800">
                {mengubah ? 'Ubah Transaksi' : 'Tambah Transaksi'}
            </h2>

            <div className="space-y-3">
                <div>
                    <label htmlFor="tanggal" className="mb-1 block font-semibold text-teal-900">Tanggal</label>
                    <input type="date" id="tanggal" name="tanggal" value={form.tanggal} onChange={handleChange} className={kelasInput} />
                </div>

                <div>
                    <label htmlFor="jenis" className="mb-1 block font-semibold text-teal-900">Jenis</label>
                    <select id="jenis" name="jenis" value={form.jenis} onChange={handleChange} className={kelasInput}>
                        <option value="pemasukan">Pemasukan</option>
                        <option value="pengeluaran">Pengeluaran</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="kategori" className="mb-1 block font-semibold text-teal-900">Kategori</label>
                    <select id="kategori" name="kategori" value={form.kategori} onChange={handleChange} className={kelasInput}>
                        <option value="">-- Pilih kategori --</option>
                        {KATEGORI.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="nominal" className="mb-1 block font-semibold text-teal-900">Nominal (Rp)</label>
                    <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        id="nominal"
                        name="nominal"
                        placeholder="Contoh: 25.000"
                        value={form.nominal}
                        onChange={handleChange}
                        className={kelasInput}
                    />
                </div>

                <div>
                    <label htmlFor="metode" className="mb-1 block font-semibold text-teal-900">Metode</label>
                    <select id="metode" name="metode" value={form.metode} onChange={handleChange} className={kelasInput}>
                        <option value="Tunai">Tunai</option>
                        <option value="Transfer">Transfer</option>
                        <option value="E-wallet">E-wallet</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="catatan" className="mb-1 block font-semibold text-teal-900">Catatan</label>
                    <textarea
                        id="catatan"
                        name="catatan"
                        rows="3"
                        maxLength={200}
                        placeholder="Contoh: makan siang di warteg"
                        value={form.catatan}
                        onChange={handleChange}
                        className={kelasInput}
                    />
                </div>
            </div>

            {pesanError && <p className="mt-3 text-sm text-red-600">{pesanError}</p>}

            <div className="mt-4 flex gap-2">
                <button
                    type="submit"
                    disabled={sibuk}
                    className="w-full rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
                >
                    {sibuk ? 'Menyimpan...' : mengubah ? 'Simpan Perubahan' : 'Tambah'}
                </button>
                {mengubah && (
                    <button
                        type="button"
                        onClick={onBatal}
                        className="shrink-0 rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-600 hover:bg-gray-100"
                    >
                        Batal
                    </button>
                )}
            </div>
        </form>
    )
}

export default FormTransaksi