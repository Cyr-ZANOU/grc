import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConformiteService } from './conformite.service';
import { ConformiteController } from './conformite.controller';
import { Conformite } from './conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Conformite])],
  controllers: [ConformiteController],
  providers: [ConformiteService]
})
export class ConformiteModule {}
