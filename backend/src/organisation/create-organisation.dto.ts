import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrganisationDto {
  @ApiPropertyOptional()
  nom?: string;
  @ApiPropertyOptional()
  type?: string;
  @ApiPropertyOptional()
  dateCreation?: Date;
}
