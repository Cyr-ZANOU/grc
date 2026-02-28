import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCriticiteDto {
  @ApiPropertyOptional()
  nom?: string;
}
