import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class CategorieMenace {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  couleur: string;

  @ApiProperty({ type: () => require('../menace/menace.entity').Menace, isArray: true })
  @OneToMany('Menace', 'categorieMenace')
  menaces: any[];
}
