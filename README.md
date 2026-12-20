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

Tugas 10

Backend sekarang menyimpan data Transaksi secara permanen di **PostgreSQL** memakai **Prisma ORM**
. Controller tidak diubah, hanya `TransaksiService`.

Menyiapkan database:
1. Buat database `kosflow` di PostgreSQL (lewat pgAdmin 4).
2. Salin `backend/.env.example` menjadi `backend/.env`, lalu isi password PostgreSQL Anda.
3. Jalankan:

       cd backend
       npm install
       npx prisma migrate deploy
       npm run start:dev

- `prisma/schema.prisma` : model `Transaksi` dan enum `JenisTransaksi`
- `prisma/migrations/` : migrasi awal (tabel `transaksi`)
- `src/prisma/` : `PrismaService` dan `PrismaModule`
- `src/transaksi/transaksi.service.ts` : CRUD memakai Prisma Client

Point 1

<img width="1591" height="836" alt="image" src="https://github.com/user-attachments/assets/20c2a968-8f1f-4105-9a78-51e4db4e2a2b" />

Point 2

Lupa ke SS

Point 3

<img width="892" height="476" alt="image" src="https://github.com/user-attachments/assets/bb4d0758-a4a8-4455-912a-5729a0e9f7eb" />

Point 4 Struktur

<img width="447" height="667" alt="image" src="https://github.com/user-attachments/assets/62f5121a-e983-4207-9d1b-ac857a28d3a9" />

Point 5 crud

Get
<img width="1450" height="852" alt="image" src="https://github.com/user-attachments/assets/c26b5138-3915-41ee-9099-9f39fbb9ede9" />

<img width="1441" height="852" alt="image" src="https://github.com/user-attachments/assets/a58ea1af-30ca-40b7-b442-0ea6f62dcb38" />

Post

<img width="1463" height="433" alt="image" src="https://github.com/user-attachments/assets/ac769e55-9584-431d-8c67-7ddaa5207ef7" />

<img width="1377" height="426" alt="image" src="https://github.com/user-attachments/assets/369f4d52-211f-4272-9b03-5d2c0e8567d1" />

Patch

<img width="1372" height="362" alt="image" src="https://github.com/user-attachments/assets/e46e69cc-1968-40df-b404-1d98d5bc61c8" />


Delete

<img width="1453" height="287" alt="image" src="https://github.com/user-attachments/assets/e8fca5a4-07c3-4783-a224-6855f85a9f9a" />

Hasil Delete

<img width="1461" height="853" alt="image" src="https://github.com/user-attachments/assets/2017680c-1272-47c3-97e2-9e09bcf7b43e" />

Test Error

Get

<img width="1386" height="262" alt="image" src="https://github.com/user-attachments/assets/a0b5322b-3f88-4507-9b46-3a89e25931e3" />

Post

<img width="1432" height="336" alt="image" src="https://github.com/user-attachments/assets/7b1dab38-7a07-4200-9539-40e2117ca02c" />

Patch

<img width="1227" height="311" alt="image" src="https://github.com/user-attachments/assets/d0452423-dfc7-46ae-9a4e-25c3d26902b4" />

Delete

<img width="1353" height="327" alt="image" src="https://github.com/user-attachments/assets/99dd1860-b3fd-431f-b6c2-00c629ef2b16" />

## Tugas 11 - JWT Auth dan Keamanan Dasar
Aplikasi sekarang memiliki registrasi dan login. Password disimpan sebagai hash bcrypt,
login menghasilkan JWT, dan endpoint transaksi hanya bisa diakses dengan token yang valid.
