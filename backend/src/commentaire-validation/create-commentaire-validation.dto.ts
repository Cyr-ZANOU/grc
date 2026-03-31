import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ActionValidation } from '../common/enums/action-validation.enum';

export class CreateCommentaireValidationDto {
  @ApiProperty({ description: 'Type d\'entité (ex: evaluation-criticite, evaluation-conformite, evaluation-risque, mise-en-conformite)' })
  entiteType: string;

  @ApiProperty({ description: 'UUID de l\'entité concernée' })
  entiteId: string;

  @ApiProperty({ enum: ActionValidation })
  action: ActionValidation;

  @ApiPropertyOptional()
  commentaire?: string;

  @ApiPropertyOptional()
  auteur?: string;
}
