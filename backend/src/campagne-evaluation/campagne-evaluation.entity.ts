import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutCampagne } from '../common/enums/statut-campagne.enum';

@Entity()
export class CampagneEvaluation {
    @ApiProperty()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty()
    @Column({ type: 'varchar', nullable: true })
    nom: string;

    @ApiProperty()
    @Column({ type: 'timestamp', nullable: true })
    dateDebut: Date;

    @ApiProperty()
    @Column({ type: 'timestamp', nullable: true })
    dateFin: Date;

    @ApiProperty({ enum: StatutCampagne })
    @Column({ type: 'enum', enum: StatutCampagne, default: StatutCampagne.EN_COURS })
    statut: StatutCampagne;
}
