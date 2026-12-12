-- CreateEnum
CREATE TYPE "JenisTransaksi" AS ENUM ('pemasukan', 'pengeluaran');

-- CreateTable
CREATE TABLE "transaksi" (
    "id" SERIAL NOT NULL,
    "tanggal" TEXT NOT NULL,
    "jenis" "JenisTransaksi" NOT NULL,
    "kategori" TEXT NOT NULL,
    "nominal" INTEGER NOT NULL,
    "metode" TEXT NOT NULL,
    "catatan" TEXT,
    "dibuatPada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "transaksi_pkey" PRIMARY KEY ("id")
);
