import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Statut } from '../statut/statut.entity';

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

    @ApiProperty({ type: () => Statut })
    @ManyToOne(() => Statut, { eager: true, nullable: true })
    @JoinColumn({ name: 'statutId' })
    statut: Statut;
}
