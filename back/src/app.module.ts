import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StatsModule } from './stats/stats.module';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { RoomModule } from './room/room.module';
import { SignalModule } from './signal/signal.module';
import { PeerModule } from './peer/peer.module';

@Module({
  imports: [
    DatabaseModule,
    StatsModule,
    RedisModule,
    RoomModule,
    SignalModule,
    PeerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
