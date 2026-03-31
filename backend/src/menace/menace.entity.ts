import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Menace {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  categorie: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ type: () => require('../categorie-menace/categorie-menace.entity').CategorieMenace })
  @ManyToOne('CategorieMenace', 'menaces', { eager: true, nullable: true })
  @JoinColumn({ name: 'categorieMenaceId' })
  categorieMenace: any;
}
