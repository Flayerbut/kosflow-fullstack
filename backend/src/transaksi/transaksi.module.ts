import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { TransaksiController } from './transaksi.controller';
import { TransaksiService } from './transaksi.service';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [TransaksiController],
  providers: [TransaksiService],
})
export class TransaksiModule {}