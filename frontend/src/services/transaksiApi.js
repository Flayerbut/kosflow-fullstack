    const URL_TRANSAKSI = 'http://localhost:3000/transaksi'

    async function bacaRespons(respons) {
    if (!respons.ok) {
        let pesan = `Server menjawab dengan status ${respons.status}`
        try {
        const isi = await respons.json()
        if (isi.message) {
            pesan = Array.isArray(isi.message) ? isi.message.join(', ') : isi.message
        }
        } catch {
        // isi respons bukan JSON, pakai pesan bawaan
        }
        throw new Error(pesan)
    }
    return respons.json()
    }

    export async function ambilSemuaTransaksi() {
    const respons = await fetch(URL_TRANSAKSI)
    const data = await bacaRespons(respons)

    if (!Array.isArray(data)) {
        throw new Error('Format data transaksi dari server tidak sesuai')
    }

    return data
    }

    export async function tambahTransaksi(dataBaru) {
    const respons = await fetch(URL_TRANSAKSI, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru),
    })
    return bacaRespons(respons)
    }

    export async function ubahTransaksi(id, dataBaru) {
    const respons = await fetch(`${URL_TRANSAKSI}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru),
    })
    return bacaRespons(respons)
    }

    export async function hapusTransaksi(id) {
    const respons = await fetch(`${URL_TRANSAKSI}/${id}`, { method: 'DELETE' })
    return bacaRespons(respons)
    }