import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEchelleProbabiliteDto {
  @ApiPropertyOptional()
  nom?: string;

  @ApiPropertyOptional()
  valeur?: number;

  @ApiPropertyOptional()
  description?: string;
}
