import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticiteController } from './evaluation-criticite.controller';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { NoteCriticite } from '../note-criticite/note-criticite.entity';
import { QualificationCriticite } from '../qualification-criticite/qualification-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationCriticite, NoteCriticite, QualificationCriticite])],
  controllers: [EvaluationCriticiteController],
  providers: [EvaluationCriticiteService]
})
export class EvaluationCriticiteModule { }
