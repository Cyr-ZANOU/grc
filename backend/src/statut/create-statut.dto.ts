import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStatutDto {
  @ApiPropertyOptional()
  nom?: string;
}
