import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEvaluationConformiteDto {
  @ApiPropertyOptional()
  ordre?: number;
  @ApiPropertyOptional()
  dateEvaluation?: Date;
}
