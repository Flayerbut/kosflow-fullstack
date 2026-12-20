import { bacaRespons } from './http'

const URL_AUTH = 'http://localhost:3000/auth'

export async function daftarAkun(data) {
  const respons = await fetch(`${URL_AUTH}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return bacaRespons(respons)
}

export async function masukAkun(data) {
  const respons = await fetch(`${URL_AUTH}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return bacaRespons(respons)
}