import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MesureDeConformiteService } from './mesure-de-conformite.service';
import { MesureDeConformiteController } from './mesure-de-conformite.controller';
import { MesureDeConformite } from './mesure-de-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MesureDeConformite])],
  controllers: [MesureDeConformiteController],
  providers: [MesureDeConformiteService]
})
export class MesureDeConformiteModule {}
