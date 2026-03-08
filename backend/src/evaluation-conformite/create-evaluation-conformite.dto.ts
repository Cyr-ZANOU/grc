import { ApiPropertyOptional } from '@nestjs/swagger';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';

export class CreateEvaluationConformiteDto {
  @ApiPropertyOptional()
  ordre?: number;
  @ApiPropertyOptional()
  dateEvaluation?: Date;
  @ApiPropertyOptional()
  actifId?: string;
  @ApiPropertyOptional()
  campagneId?: string;
  @ApiPropertyOptional({ enum: StatutEvaluation })
  statut?: StatutEvaluation;
}
