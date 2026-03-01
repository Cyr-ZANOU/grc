import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class QualificationConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  questions: string;

  @ApiProperty({ type: () => require('../mesure-de-conformite/mesure-de-conformite.entity').MesureDeConformite })
  @ManyToOne('MesureDeConformite', { eager: true, nullable: true })
  @JoinColumn({ name: 'mesureDeConformiteId' })
  mesureDeConformite: any;
}
