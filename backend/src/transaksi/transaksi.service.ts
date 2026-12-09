import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTransaksiDto } from './dto/create-transaksi.dto';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto';
import { Transaksi } from './entities/transaksi.entity';

@Injectable()
export class TransaksiService {
  // Penyimpanan sementara di memori. Data hilang saat server restart (diganti database di Tugas 10).
  private daftarTransaksi: Transaksi[] = [
    { id: 1, tanggal: '2026-12-01', jenis: 'pemasukan', kategori: 'Kiriman orang tua', nominal: 1500000, metode: 'Transfer', catatan: 'Kiriman bulanan', dibuatPada: new Date('2026-12-01') },
    { id: 2, tanggal: '2026-12-02', jenis: 'pengeluaran', kategori: 'Makan', nominal: 25000, metode: 'Tunai', catatan: 'Makan siang di warteg', dibuatPada: new Date('2026-12-02') },
    { id: 3, tanggal: '2026-12-03', jenis: 'pengeluaran', kategori: 'Listrik', nominal: 50000, metode: 'E-wallet', catatan: 'Token listrik kos', dibuatPada: new Date('2026-12-03') },
    { id: 4, tanggal: '2026-12-04', jenis: 'pengeluaran', kategori: 'Laundry', nominal: 35000, metode: 'Tunai', catatan: 'Laundry mingguan', dibuatPada: new Date('2026-12-04') },
    { id: 5, tanggal: '2026-12-05', jenis: 'pemasukan', kategori: 'Freelance', nominal: 200000, metode: 'E-wallet', catatan: 'Desain poster', dibuatPada: new Date('2026-12-05') },
  ];

  private idBerikutnya = 6;

  private hitungSaldo(): number {
    return this.daftarTransaksi.reduce(
      (saldo, t) =>
        t.jenis === 'pemasukan' ? saldo + t.nominal : saldo - t.nominal,
      0,
    );
  }

  create(createTransaksiDto: CreateTransaksiDto): Transaksi {
    if (
      createTransaksiDto.jenis === 'pengeluaran' &&
      createTransaksiDto.nominal > this.hitungSaldo()
    ) {
      throw new BadRequestException('Saldo tidak cukup untuk pengeluaran ini');
    }

    const transaksiBaru: Transaksi = {
      id: this.idBerikutnya++,
      ...createTransaksiDto,
      dibuatPada: new Date(),
    };
    this.daftarTransaksi.push(transaksiBaru);
    return transaksiBaru;
  }

  findAll(): Transaksi[] {
    return this.daftarTransaksi;
  }

  findOne(id: number): Transaksi {
    const transaksi = this.daftarTransaksi.find((t) => t.id === id);
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan id ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  update(id: number, updateTransaksiDto: UpdateTransaksiDto): Transaksi {
    const transaksi = this.findOne(id);
    Object.assign(transaksi, updateTransaksiDto);
    return transaksi;
  }

  remove(id: number) {
    const transaksi = this.findOne(id);
    this.daftarTransaksi = this.daftarTransaksi.filter((t) => t.id !== id);
    return { pesan: `Transaksi "${transaksi.kategori}" berhasil dihapus` };
  }
}