import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMesureDeConformiteDto {
  @ApiPropertyOptional()
  name?: string;
  @ApiPropertyOptional()
  description?: string;
}
