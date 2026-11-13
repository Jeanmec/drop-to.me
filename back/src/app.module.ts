import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { SignalModule } from './signal/signal.module';
import { PeerModule } from './peer/peer.module';

@Module({
  imports: [DatabaseModule, SignalModule, PeerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
