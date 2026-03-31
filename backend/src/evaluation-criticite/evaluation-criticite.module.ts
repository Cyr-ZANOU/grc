import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticiteController } from './evaluation-criticite.controller';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { NoteCriticite } from '../note-criticite/note-criticite.entity';
import { QualificationCriticite } from '../qualification-criticite/qualification-criticite.entity';
import { Criticite } from '../criticite/criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationCriticite, NoteCriticite, QualificationCriticite, Criticite])],
  controllers: [EvaluationCriticiteController],
  providers: [EvaluationCriticiteService]
})
export class EvaluationCriticiteModule { }
