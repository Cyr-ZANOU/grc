import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNoteCriticiteDto {
  @ApiPropertyOptional()
  valeur?: number;
  @ApiPropertyOptional()
  dateNote?: Date;
}
