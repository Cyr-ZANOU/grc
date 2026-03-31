import { ApiPropertyOptional } from '@nestjs/swagger';
import { CategorieDocument } from '../common/enums/categorie-document.enum';

export class CreateDocumentDto {
  @ApiPropertyOptional()
  nom?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  fichier?: string;

  @ApiPropertyOptional()
  mimeType?: string;

  @ApiPropertyOptional()
  taille?: number;

  @ApiPropertyOptional({ enum: CategorieDocument })
  categorie?: CategorieDocument;

  @ApiPropertyOptional()
  actifId?: string;

  @ApiPropertyOptional()
  uploadePar?: string;
}
