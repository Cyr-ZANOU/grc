import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NoteCriticite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  valeur: number;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateNote: Date;

  @Column({ nullable: true })
  evaluationId: string;

  @ManyToOne('EvaluationCriticite', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'evaluationId' })
  evaluation: any;

  @ApiProperty({ type: () => require('../niveau-de-criticite-qualification-criticite/niveau-de-criticite-qualification-criticite.entity').NiveauDeCriticiteQualificationCriticite })
  @ManyToOne('NiveauDeCriticiteQualificationCriticite', { eager: true, nullable: true })
  @JoinColumn({ name: 'niveauDeCriticiteQualificationCriticiteId' })
  niveauQualification: any;
}
