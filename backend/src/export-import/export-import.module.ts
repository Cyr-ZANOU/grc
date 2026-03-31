import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExportImportController } from './export-import.controller';
import { ExportImportService } from './export-import.service';
import { ActifInformationnel } from '../actif-informationnel/actif-informationnel.entity';
import { EvaluationCriticite } from '../evaluation-criticite/evaluation-criticite.entity';
import { EvaluationConformite } from '../evaluation-conformite/evaluation-conformite.entity';
import { EvaluationRisque } from '../evaluation-risque/evaluation-risque.entity';
import { Incident } from '../incident/incident.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ActifInformationnel,
      EvaluationCriticite,
      EvaluationConformite,
      EvaluationRisque,
      Incident,
    ]),
  ],
  controllers: [ExportImportController],
  providers: [ExportImportService],
})
export class ExportImportModule {}
