import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePermissionDto {
  @ApiPropertyOptional()
  nom?: string;
  @ApiPropertyOptional()
  code?: string;
  @ApiPropertyOptional()
  description?: string;
}
