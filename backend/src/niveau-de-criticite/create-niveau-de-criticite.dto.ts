import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNiveauDeCriticiteDto {
  @ApiPropertyOptional()
  nom?: string;
  @ApiPropertyOptional()
  valeur?: number;
  @ApiPropertyOptional()
  coef?: number;
}
