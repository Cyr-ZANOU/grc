import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEtapeMesureDeConformiteDto {
  @ApiPropertyOptional()
  name?: string;
  @ApiPropertyOptional()
  description?: string;
}
