import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransaksiDto } from './dto/create-transaksi.dto';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto';

@Injectable()
export class TransaksiService {
  constructor(private readonly prisma: PrismaService) {}

  private async hitungSaldo(): Promise<number> {
    const [masuk, keluar] = await Promise.all([
      this.prisma.transaksi.aggregate({
        where: { jenis: 'pemasukan' },
        _sum: { nominal: true },
      }),
      this.prisma.transaksi.aggregate({
        where: { jenis: 'pengeluaran' },
        _sum: { nominal: true },
      }),
    ]);
    return (masuk._sum.nominal ?? 0) - (keluar._sum.nominal ?? 0);
  }

  async create(createTransaksiDto: CreateTransaksiDto) {
    if (
      createTransaksiDto.jenis === 'pengeluaran' &&
      createTransaksiDto.nominal > (await this.hitungSaldo())
    ) {
      throw new BadRequestException('Saldo tidak cukup untuk pengeluaran ini');
    }

    return this.prisma.transaksi.create({ data: { ...createTransaksiDto } });
  }

  findAll() {
    return this.prisma.transaksi.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const transaksi = await this.prisma.transaksi.findUnique({ where: { id } });
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan id ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  async update(id: number, updateTransaksiDto: UpdateTransaksiDto) {
    await this.findOne(id);
    return this.prisma.transaksi.update({
      where: { id },
      data: { ...updateTransaksiDto },
    });
  }

  async remove(id: number) {
    const transaksi = await this.findOne(id);
    await this.prisma.transaksi.delete({ where: { id } });
    return { pesan: `Transaksi "${transaksi.kategori}" berhasil dihapus` };
  }
}