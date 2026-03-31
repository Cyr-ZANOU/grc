import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEtapeMiseEnConformiteDto {
  @ApiPropertyOptional()
  description?: string;
  @ApiPropertyOptional()
  dateCible?: Date;
  @ApiPropertyOptional()
  dateRealisation?: Date;
  @ApiPropertyOptional()
  ordre?: number;
  @ApiPropertyOptional()
  preuve?: string;
  @ApiPropertyOptional()
  miseEnConformiteId?: string;
  @ApiPropertyOptional()
  mesureDeConformiteId?: string;
  @ApiPropertyOptional()
  etapeMesureDeConformiteId?: string;
}
