import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNoteRisqueDto {
  @ApiPropertyOptional()
  evaluationId?: string;

  @ApiPropertyOptional()
  menaceId?: string;

  @ApiPropertyOptional()
  probabilite?: number;

  @ApiPropertyOptional()
  impact?: number;

  @ApiPropertyOptional()
  commentaire?: string;
}
