import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenaceService } from './menace.service';
import { MenaceController } from './menace.controller';
import { Menace } from './menace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Menace])],
  controllers: [MenaceController],
  providers: [MenaceService],
})
export class MenaceModule {}
