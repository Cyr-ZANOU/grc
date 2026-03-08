import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateActifInformationnelDto {
  @ApiPropertyOptional()
  nom?: string;
  @ApiPropertyOptional()
  description?: string;
  @ApiPropertyOptional()
  type?: string;
  @ApiPropertyOptional()
  organisationId?: string;
}
