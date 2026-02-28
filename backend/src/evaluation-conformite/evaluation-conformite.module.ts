import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformiteController } from './evaluation-conformite.controller';
import { EvaluationConformite } from './evaluation-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvaluationConformite])],
  controllers: [EvaluationConformiteController],
  providers: [EvaluationConformiteService]
})
export class EvaluationConformiteModule {}
