import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NiveauConformite {
    @ApiProperty()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty()
    @Column({ type: 'varchar', nullable: true })
    nom: string;

    @ApiProperty()
    @Column({ type: 'float', nullable: true })
    valeur: number;
}
