import { TransaksiService } from './transaksi.service';
import { CreateTransaksiDto } from './dto/create-transaksi.dto';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto';
export declare class TransaksiController {
    private readonly transaksiService;
    constructor(transaksiService: TransaksiService);
    create(createTransaksiDto: CreateTransaksiDto): import("./entities/transaksi.entity").Transaksi;
    findAll(): import("./entities/transaksi.entity").Transaksi[];
    findOne(id: number): import("./entities/transaksi.entity").Transaksi;
    update(id: number, updateTransaksiDto: UpdateTransaksiDto): import("./entities/transaksi.entity").Transaksi;
    remove(id: number): {
        pesan: string;
    };
}
