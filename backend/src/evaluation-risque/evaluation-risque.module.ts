import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationRisqueService } from './evaluation-risque.service';
import { EvaluationRisqueController } from './evaluation-risque.controller';
import { EvaluationRisque } from './evaluation-risque.entity';
import { NoteRisque } from '../note-risque/note-risque.entity';
import { Menace } from '../menace/menace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationRisque, NoteRisque, Menace])],
  controllers: [EvaluationRisqueController],
  providers: [EvaluationRisqueService],
})
export class EvaluationRisqueModule {}
