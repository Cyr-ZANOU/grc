import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NiveauDeCriticiteQualificationCriticite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty({ type: () => require('../qualification-criticite/qualification-criticite.entity').QualificationCriticite })
  @ManyToOne('QualificationCriticite', { eager: true, nullable: true })
  @JoinColumn({ name: 'qualificationCriticiteId' })
  qualification: any;

  @ApiProperty({ type: () => require('../niveau-de-criticite/niveau-de-criticite.entity').NiveauDeCriticite })
  @ManyToOne('NiveauDeCriticite', { eager: true, nullable: true })
  @JoinColumn({ name: 'niveauDeCriticiteId' })
  niveau: any;
}
