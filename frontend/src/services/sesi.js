const KUNCI_TOKEN = 'kosflow_token'
const KUNCI_USER = 'kosflow_user'

export function simpanSesi(token, user) {
  localStorage.setItem(KUNCI_TOKEN, token)
  localStorage.setItem(KUNCI_USER, JSON.stringify(user))
}

export function ambilToken() {
  return localStorage.getItem(KUNCI_TOKEN)
}

export function ambilUser() {
  try {
    const mentah = localStorage.getItem(KUNCI_USER)
    return mentah ? JSON.parse(mentah) : null
  } catch {
    return null
  }
}

export function hapusSesi() {
  localStorage.removeItem(KUNCI_TOKEN)
  localStorage.removeItem(KUNCI_USER)
}