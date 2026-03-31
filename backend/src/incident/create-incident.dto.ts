import { ApiPropertyOptional } from '@nestjs/swagger';
import { StatutIncident, SeveriteIncident } from '../common/enums/statut-incident.enum';

export class CreateIncidentDto {
  @ApiPropertyOptional()
  titre?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  categorie?: string;

  @ApiPropertyOptional({ enum: SeveriteIncident })
  severite?: SeveriteIncident;

  @ApiPropertyOptional({ enum: StatutIncident })
  statut?: StatutIncident;

  @ApiPropertyOptional()
  dateDetection?: Date;

  @ApiPropertyOptional()
  actifId?: string;

  @ApiPropertyOptional()
  menaceId?: string;

  @ApiPropertyOptional()
  declarePar?: string;

  @ApiPropertyOptional()
  responsable?: string;

  @ApiPropertyOptional()
  impact?: string;

  @ApiPropertyOptional()
  actionImmediate?: string;
}
