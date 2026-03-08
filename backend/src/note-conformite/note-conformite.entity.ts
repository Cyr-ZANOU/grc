import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NoteConformite {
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

  @ManyToOne('EvaluationConformite', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'evaluationId' })
  evaluation: any;

  @ApiProperty({ type: () => require('../niveau-de-conformite-qualification-conformite/niveau-de-conformite-qualification-conformite.entity').NiveauDeConformiteQualificationConformite })
  @ManyToOne('NiveauDeConformiteQualificationConformite', { eager: true, nullable: true })
  @JoinColumn({ name: 'niveauDeConformiteQualificationConformiteId' })
  niveauQualification: any;
}
