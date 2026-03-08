import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';

@Entity()
export class EvaluationConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  ordre: number;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateEvaluation: Date;

  @Column({ nullable: true })
  actifId: string;

  @ManyToOne('ActifInformationnel', { nullable: true })
  @JoinColumn({ name: 'actifId' })
  actif: any;

  @Column({ nullable: true })
  campagneId: string;

  @ManyToOne('CampagneEvaluation', { nullable: true })
  @JoinColumn({ name: 'campagneId' })
  campagne: any;

  @ApiProperty({ enum: StatutEvaluation })
  @Column({ type: 'enum', enum: StatutEvaluation, default: StatutEvaluation.EN_COURS })
  statut: StatutEvaluation;
}
