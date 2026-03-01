import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NiveauDeConformiteQualificationConformite {
    @ApiProperty()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty()
    @Column({ type: 'text', nullable: true })
    description: string;

    @ApiProperty({ type: () => require('../qualification-conformite/qualification-conformite.entity').QualificationConformite })
    @ManyToOne('QualificationConformite', { eager: true, nullable: true })
    @JoinColumn({ name: 'qualificationConformiteId' })
    qualification: any;

    @ApiProperty({ type: () => require('../niveau-conformite/niveau-conformite.entity').NiveauConformite })
    @ManyToOne('NiveauConformite', { eager: true, nullable: true })
    @JoinColumn({ name: 'niveauConformiteId' })
    niveau: any;
}
