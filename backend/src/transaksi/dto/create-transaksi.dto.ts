import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateTransaksiDto {
  @IsDateString()
  tanggal: string;

  @IsIn(['pemasukan', 'pengeluaran'])
  jenis: 'pemasukan' | 'pengeluaran';

  @IsString()
  @IsNotEmpty()
  kategori: string;

  @IsInt()
  @Min(1)
  nominal: number;

  @IsIn(['Tunai', 'Transfer', 'E-wallet'])
  metode: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  catatan?: string;
}