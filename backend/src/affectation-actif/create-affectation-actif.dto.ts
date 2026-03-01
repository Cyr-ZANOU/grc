import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAffectationActifDto {
  @ApiPropertyOptional()
  dateDebut?: Date;
  @ApiPropertyOptional()
  dateFin?: Date;
}
