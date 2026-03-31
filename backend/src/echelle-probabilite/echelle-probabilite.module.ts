import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EchelleProbabiliteService } from './echelle-probabilite.service';
import { EchelleProbabiliteController } from './echelle-probabilite.controller';
import { EchelleProbabilite } from './echelle-probabilite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EchelleProbabilite])],
  controllers: [EchelleProbabiliteController],
  providers: [EchelleProbabiliteService],
})
export class EchelleProbabiliteModule {}
