import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampagneEvaluationController } from './campagne-evaluation.controller';
import { CampagneEvaluationService } from './campagne-evaluation.service';
import { CampagneEvaluation } from './campagne-evaluation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CampagneEvaluation])],
  controllers: [CampagneEvaluationController],
  providers: [CampagneEvaluationService],
})
export class CampagneEvaluationModule { }
