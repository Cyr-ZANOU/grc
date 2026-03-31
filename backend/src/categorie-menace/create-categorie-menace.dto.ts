import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategorieMenaceDto {
  @ApiPropertyOptional()
  nom?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  couleur?: string;
}
