import { ApiPropertyOptional } from '@nestjs/swagger';
import { StatutAction, TypeAction } from './action-incident.entity';

export class CreateActionIncidentDto {
  @ApiPropertyOptional()
  incidentId?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional({ enum: TypeAction })
  type?: TypeAction;

  @ApiPropertyOptional()
  responsable?: string;

  @ApiPropertyOptional()
  dateCible?: Date;

  @ApiPropertyOptional({ enum: StatutAction })
  statut?: StatutAction;

  @ApiPropertyOptional()
  commentaire?: string;
}
