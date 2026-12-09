"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransaksiService = void 0;
const common_1 = require("@nestjs/common");
let TransaksiService = class TransaksiService {
    daftarTransaksi = [
        { id: 1, tanggal: '2026-12-01', jenis: 'pemasukan', kategori: 'Kiriman orang tua', nominal: 1500000, metode: 'Transfer', catatan: 'Kiriman bulanan', dibuatPada: new Date('2026-12-01') },
        { id: 2, tanggal: '2026-12-02', jenis: 'pengeluaran', kategori: 'Makan', nominal: 25000, metode: 'Tunai', catatan: 'Makan siang di warteg', dibuatPada: new Date('2026-12-02') },
        { id: 3, tanggal: '2026-12-03', jenis: 'pengeluaran', kategori: 'Listrik', nominal: 50000, metode: 'E-wallet', catatan: 'Token listrik kos', dibuatPada: new Date('2026-12-03') },
        { id: 4, tanggal: '2026-12-04', jenis: 'pengeluaran', kategori: 'Laundry', nominal: 35000, metode: 'Tunai', catatan: 'Laundry mingguan', dibuatPada: new Date('2026-12-04') },
        { id: 5, tanggal: '2026-12-05', jenis: 'pemasukan', kategori: 'Freelance', nominal: 200000, metode: 'E-wallet', catatan: 'Desain poster', dibuatPada: new Date('2026-12-05') },
    ];
    idBerikutnya = 6;
    hitungSaldo() {
        return this.daftarTransaksi.reduce((saldo, t) => t.jenis === 'pemasukan' ? saldo + t.nominal : saldo - t.nominal, 0);
    }
    create(createTransaksiDto) {
        if (createTransaksiDto.jenis === 'pengeluaran' &&
            createTransaksiDto.nominal > this.hitungSaldo()) {
            throw new common_1.BadRequestException('Saldo tidak cukup untuk pengeluaran ini');
        }
        const transaksiBaru = {
            id: this.idBerikutnya++,
            ...createTransaksiDto,
            dibuatPada: new Date(),
        };
        this.daftarTransaksi.push(transaksiBaru);
        return transaksiBaru;
    }
    findAll() {
        return this.daftarTransaksi;
    }
    findOne(id) {
        const transaksi = this.daftarTransaksi.find((t) => t.id === id);
        if (!transaksi) {
            throw new common_1.NotFoundException(`Transaksi dengan id ${id} tidak ditemukan`);
        }
        return transaksi;
    }
    update(id, updateTransaksiDto) {
        const transaksi = this.findOne(id);
        Object.assign(transaksi, updateTransaksiDto);
        return transaksi;
    }
    remove(id) {
        const transaksi = this.findOne(id);
        this.daftarTransaksi = this.daftarTransaksi.filter((t) => t.id !== id);
        return { pesan: `Transaksi "${transaksi.kategori}" berhasil dihapus` };
    }
};
exports.TransaksiService = TransaksiService;
exports.TransaksiService = TransaksiService = __decorate([
    (0, common_1.Injectable)()
], TransaksiService);
//# sourceMappingURL=transaksi.service.js.map