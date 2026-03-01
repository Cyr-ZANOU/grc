import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Criticite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  coef: number;

  @ApiProperty({ type: () => require('../qualification-criticite/qualification-criticite.entity').QualificationCriticite, isArray: true })
  @OneToMany('QualificationCriticite', 'criticite')
  qualifications: any[];
}
