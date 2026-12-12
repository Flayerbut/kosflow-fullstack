import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TransaksiModule } from './transaksi/transaksi.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), TransaksiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}