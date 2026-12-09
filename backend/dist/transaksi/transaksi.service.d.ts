import { CreateTransaksiDto } from './dto/create-transaksi.dto';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto';
import { Transaksi } from './entities/transaksi.entity';
export declare class TransaksiService {
    private daftarTransaksi;
    private idBerikutnya;
    private hitungSaldo;
    create(createTransaksiDto: CreateTransaksiDto): Transaksi;
    findAll(): Transaksi[];
    findOne(id: number): Transaksi;
    update(id: number, updateTransaksiDto: UpdateTransaksiDto): Transaksi;
    remove(id: number): {
        pesan: string;
    };
}
