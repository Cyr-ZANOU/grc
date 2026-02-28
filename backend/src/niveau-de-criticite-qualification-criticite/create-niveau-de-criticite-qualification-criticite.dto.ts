import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNiveauDeCriticiteQualificationCriticiteDto {
  @ApiPropertyOptional()
  description?: string;
}
