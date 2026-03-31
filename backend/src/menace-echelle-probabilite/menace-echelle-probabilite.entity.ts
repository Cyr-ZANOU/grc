import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class MenaceEchelleProbabilite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ type: () => require('../echelle-probabilite/echelle-probabilite.entity').EchelleProbabilite })
  @ManyToOne('EchelleProbabilite', { eager: true, nullable: true })
  @JoinColumn({ name: 'echelleProbabiliteId' })
  echelleProbabilite: any;

  @ApiProperty({ type: () => require('../menace/menace.entity').Menace })
  @ManyToOne('Menace', { eager: true, nullable: true })
  @JoinColumn({ name: 'menaceId' })
  menace: any;
}
