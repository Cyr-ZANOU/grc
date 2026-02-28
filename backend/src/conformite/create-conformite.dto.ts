import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateConformiteDto {
  @ApiPropertyOptional()
  name?: string;
  @ApiPropertyOptional()
  code?: string;
}
