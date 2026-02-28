import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQualificationConformiteDto {
  @ApiPropertyOptional()
  questions?: string;
}
