import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCampagneEvaluationDto {
  @ApiPropertyOptional()
  nom?: string;
  @ApiPropertyOptional()
  dateDebut?: Date;
  @ApiPropertyOptional()
  dateFin?: Date;
}
