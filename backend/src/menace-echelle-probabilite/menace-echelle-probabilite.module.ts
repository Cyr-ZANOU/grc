import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenaceEchelleProbabiliteService } from './menace-echelle-probabilite.service';
import { MenaceEchelleProbabiliteController } from './menace-echelle-probabilite.controller';
import { MenaceEchelleProbabilite } from './menace-echelle-probabilite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MenaceEchelleProbabilite])],
  controllers: [MenaceEchelleProbabiliteController],
  providers: [MenaceEchelleProbabiliteService],
})
export class MenaceEchelleProbabiliteModule {}
