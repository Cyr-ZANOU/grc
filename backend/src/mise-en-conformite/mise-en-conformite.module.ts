import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MiseEnConformiteService } from './mise-en-conformite.service';
import { MiseEnConformiteController } from './mise-en-conformite.controller';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { EtapeMiseEnConformite } from '../etape-mise-en-conformite/etape-mise-en-conformite.entity';
import { EvaluationConformite } from '../evaluation-conformite/evaluation-conformite.entity';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { NiveauConformite } from '../niveau-conformite/niveau-conformite.entity';
import { EtapeMesureDeConformite } from '../etape-mesure-de-conformite/etape-mesure-de-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    MiseEnConformite,
    EtapeMiseEnConformite,
    EvaluationConformite,
    NoteConformite,
    NiveauConformite,
    EtapeMesureDeConformite,
  ])],
  controllers: [MiseEnConformiteController],
  providers: [MiseEnConformiteService]
})
export class MiseEnConformiteModule {}
