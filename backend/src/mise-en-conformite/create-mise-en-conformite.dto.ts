import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMiseEnConformiteDto {
  @ApiPropertyOptional()
  description?: string;
  @ApiPropertyOptional()
  dateCible?: Date;
  @ApiPropertyOptional()
  dateRealisation?: Date;
  @ApiPropertyOptional()
  actifId?: string;
  @ApiPropertyOptional()
  evaluationConformiteId?: string;
}
