import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtapeMesureDeConformiteService } from './etape-mesure-de-conformite.service';
import { EtapeMesureDeConformiteController } from './etape-mesure-de-conformite.controller';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EtapeMesureDeConformite])],
  controllers: [EtapeMesureDeConformiteController],
  providers: [EtapeMesureDeConformiteService]
})
export class EtapeMesureDeConformiteModule {}
