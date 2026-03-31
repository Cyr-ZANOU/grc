import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEchelleImpactDto {
  @ApiPropertyOptional()
  nom?: string;

  @ApiPropertyOptional()
  valeur?: number;

  @ApiPropertyOptional()
  description?: string;
}
