import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class QualificationCriticite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  question: string;

  @ApiProperty()
  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty({ type: () => require('../criticite/criticite.entity').Criticite })
  @ManyToOne('Criticite', 'qualifications', { eager: true, nullable: true })
  @JoinColumn({ name: 'criticiteId' })
  criticite: any;
}
