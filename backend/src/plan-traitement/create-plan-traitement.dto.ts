import { ApiPropertyOptional } from '@nestjs/swagger';
import { StatutTraitementRisque, TypeTraitementRisque } from '../common/enums/statut-traitement-risque.enum';

export class CreatePlanTraitementDto {
  @ApiPropertyOptional()
  noteRisqueId?: string;

  @ApiPropertyOptional({ enum: TypeTraitementRisque })
  typeTraitement?: TypeTraitementRisque;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  responsable?: string;

  @ApiPropertyOptional()
  dateCible?: Date;

  @ApiPropertyOptional({ enum: StatutTraitementRisque })
  statut?: StatutTraitementRisque;
}
