import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformiteController } from './evaluation-conformite.controller';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { QualificationConformite } from '../qualification-conformite/qualification-conformite.entity';
import { MesureDeConformite } from '../mesure-de-conformite/mesure-de-conformite.entity';
import { NiveauConformite } from '../niveau-conformite/niveau-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationConformite, NoteConformite, QualificationConformite, MesureDeConformite, NiveauConformite])],
  controllers: [EvaluationConformiteController],
  providers: [EvaluationConformiteService]
})
export class EvaluationConformiteModule { }
