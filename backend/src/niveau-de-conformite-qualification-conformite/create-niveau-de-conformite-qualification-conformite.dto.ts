import { ApiProperty } from '@nestjs/swagger';

export class CreateNiveauDeConformiteQualificationConformiteDto {
    @ApiProperty()
    description: string;

    @ApiProperty()
    qualificationId: string;

    @ApiProperty()
    niveauId: string;
}
