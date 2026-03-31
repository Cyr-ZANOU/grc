import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMenaceEchelleProbabiliteDto {
  @ApiPropertyOptional()
  description?: string;
}
