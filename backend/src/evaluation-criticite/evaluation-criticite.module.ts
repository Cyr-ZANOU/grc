import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticiteController } from './evaluation-criticite.controller';
import { EvaluationCriticite } from './evaluation-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationCriticite])],
  controllers: [EvaluationCriticiteController],
  providers: [EvaluationCriticiteService]
})
export class EvaluationCriticiteModule {}
