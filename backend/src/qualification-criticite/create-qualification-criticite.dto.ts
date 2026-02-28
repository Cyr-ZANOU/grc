import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQualificationCriticiteDto {
  @ApiPropertyOptional()
  question?: string;
  @ApiPropertyOptional()
  description?: string;
}
