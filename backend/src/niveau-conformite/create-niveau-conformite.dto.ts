import { ApiProperty } from '@nestjs/swagger';

export class CreateNiveauConformiteDto {
    @ApiProperty()
    nom: string;

    @ApiProperty()
    valeur: number;
}
