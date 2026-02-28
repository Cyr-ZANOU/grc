import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEvaluationCriticiteDto {
  @ApiPropertyOptional()
  ordre?: number;
  @ApiPropertyOptional()
  dateEvaluation?: Date;
}
