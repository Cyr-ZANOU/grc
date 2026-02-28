import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNoteConformiteDto {
  @ApiPropertyOptional()
  valeur?: number;
  @ApiPropertyOptional()
  dateNote?: Date;
}
