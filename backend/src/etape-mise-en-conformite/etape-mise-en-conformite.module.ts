import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtapeMiseEnConformiteService } from './etape-mise-en-conformite.service';
import { EtapeMiseEnConformiteController } from './etape-mise-en-conformite.controller';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EtapeMiseEnConformite])],
  controllers: [EtapeMiseEnConformiteController],
  providers: [EtapeMiseEnConformiteService]
})
export class EtapeMiseEnConformiteModule {}
