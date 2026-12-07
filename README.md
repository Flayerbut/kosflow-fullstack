Menjalankan project
1. Install Node.js jika belum ada.
2. Buka terminal di folder project.
3. Jalankan npm install.
4. Jalankan npm run dev.
5. Buka alamat lokal yang ditampilkan Vite (biasanya http://localhost:5173).

## Tugas 9 - NestJS dan Struktur MVC
Backend KosFlow dibuat dengan NestJS di folder `backend/`. Data utamanya adalah **Transaksi**,
disimpan sementara dalam array di memori. Frontend React tersambung ke backend lewat `fetch`.

Menjalankan (dua terminal):

    cd backend && npm install && npm run start:dev    # http://localhost:3000
    cd frontend && npm install && npm run dev         # http://localhost:5173

Backend (`backend/src/transaksi/`):
- `entities/transaksi.entity.ts` : struktur data (8 field, tipe bervariasi)
- `dto/create-transaksi.dto.ts` : validasi class-validator (IsDateString, IsIn, IsInt, Min, IsOptional, dan lainnya)
- `transaksi.service.ts` : CRUD di array, NotFoundException dan BadRequestException
- `transaksi.controller.ts` : GET, POST, PATCH, DELETE, Service lewat dependency injection
- `main.ts` : ValidationPipe global dan CORS
- `requests.http` : file uji REST Client

Frontend:
- `services/transaksiApi.js` : fetch ke backend (GET, POST, PATCH, DELETE)
- `hooks/useTransaksi.js` : state loading/success/error dan fungsi tambah, ubah, hapus
- `components/FormTransaksi.jsx` : form untuk tambah dan ubah transaksi
