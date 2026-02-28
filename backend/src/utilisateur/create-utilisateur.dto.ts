import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUtilisateurDto {
  @ApiPropertyOptional()
  email?: string;
  @ApiPropertyOptional()
  npi?: string;
}
