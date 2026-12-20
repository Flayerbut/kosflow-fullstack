import { ambilToken, hapusSesi } from './sesi'

export async function bacaRespons(respons) {
  if (!respons.ok) {
    let pesan = `Server menjawab dengan status ${respons.status}`
    try {
      const isi = await respons.json()
      if (isi.message) {
        pesan = Array.isArray(isi.message) ? isi.message.join(', ') : isi.message
      }
    } catch {

    }
    throw new Error(pesan)
  }
  return respons.json()
}

// Authorization kalau sudah login
export async function apiFetch(url, opsi = {}) {
  const token = ambilToken()
  const headers = { ...(opsi.headers || {}) }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const respons = await fetch(url, { ...opsi, headers })

  // token ditolak (kedaluwarsa atau tidak valid)
  if (respons.status === 401 && token) {
    hapusSesi()
    window.dispatchEvent(new Event('kosflow:sesi-berakhir'))
  }

  return respons
}