export declare class CreateTransaksiDto {
    tanggal: string;
    jenis: 'pemasukan' | 'pengeluaran';
    kategori: string;
    nominal: number;
    metode: string;
    catatan?: string;
}
