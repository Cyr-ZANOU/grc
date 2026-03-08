import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformiteController } from './evaluation-conformite.controller';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { QualificationConformite } from '../qualification-conformite/qualification-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationConformite, NoteConformite, QualificationConformite])],
  controllers: [EvaluationConformiteController],
  providers: [EvaluationConformiteService]
})
export class EvaluationConformiteModule { }
