import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';

@Entity()
export class MiseEnConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCible: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateRealisation: Date;

  @ApiProperty({ enum: StatutMiseEnConformite })
  @Column({ type: 'enum', enum: StatutMiseEnConformite, default: StatutMiseEnConformite.EN_COURS })
  statut: StatutMiseEnConformite;

  @Column({ nullable: true })
  actifId: string;

  @ManyToOne('ActifInformationnel', { nullable: true })
  @JoinColumn({ name: 'actifId' })
  actif: any;

  @Column({ nullable: true })
  evaluationConformiteId: string;

  @ManyToOne('EvaluationConformite', { nullable: true })
  @JoinColumn({ name: 'evaluationConformiteId' })
  evaluationConformite: any;

  @OneToMany('EtapeMiseEnConformite', 'miseEnConformite', { cascade: true })
  etapes: any[];
}
