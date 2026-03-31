import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMenaceDto {
  @ApiPropertyOptional()
  nom?: string;

  @ApiPropertyOptional()
  categorie?: string;

  @ApiPropertyOptional()
  description?: string;
}
