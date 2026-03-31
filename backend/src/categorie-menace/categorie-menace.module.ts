import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategorieMenaceService } from './categorie-menace.service';
import { CategorieMenaceController } from './categorie-menace.controller';
import { CategorieMenace } from './categorie-menace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CategorieMenace])],
  controllers: [CategorieMenaceController],
  providers: [CategorieMenaceService],
})
export class CategorieMenaceModule {}
