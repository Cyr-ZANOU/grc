import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NoteRisque {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  evaluationId: string;

  @ManyToOne('EvaluationRisque', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'evaluationId' })
  evaluation: any;

  @Column({ nullable: true })
  menaceId: string;

  @ManyToOne('Menace', { eager: true, nullable: true })
  @JoinColumn({ name: 'menaceId' })
  menace: any;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  probabilite: number;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  impact: number;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  niveauRisque: number;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  niveauRisqueLabel: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateNote: Date;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  commentaire: string;
}
