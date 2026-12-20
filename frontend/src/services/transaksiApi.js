import { apiFetch, bacaRespons } from './http'

const URL_TRANSAKSI = 'http://localhost:3000/transaksi'

export async function ambilSemuaTransaksi() {
  const respons = await apiFetch(URL_TRANSAKSI)
  const data = await bacaRespons(respons)

  if (!Array.isArray(data)) {
    throw new Error('Format data transaksi dari server tidak sesuai')
  }

  return data
}

export async function tambahTransaksi(dataBaru) {
  const respons = await apiFetch(URL_TRANSAKSI, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBaru),
  })
  return bacaRespons(respons)
}

export async function ubahTransaksi(id, dataBaru) {
  const respons = await apiFetch(`${URL_TRANSAKSI}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBaru),
  })
  return bacaRespons(respons)
}

export async function hapusTransaksi(id) {
  const respons = await apiFetch(`${URL_TRANSAKSI}/${id}`, { method: 'DELETE' })
  return bacaRespons(respons)
}