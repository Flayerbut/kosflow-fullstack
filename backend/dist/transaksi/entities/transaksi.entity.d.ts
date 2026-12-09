export declare class Transaksi {
    id: number;
    tanggal: string;
    jenis: 'pemasukan' | 'pengeluaran';
    kategori: string;
    nominal: number;
    metode: string;
    catatan?: string;
    dibuatPada: Date;
}
