import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';

@Entity()
export class EtapeMiseEnConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCible: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateRealisation: Date;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  ordre: number;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  preuve: string;

  @ApiProperty({ enum: StatutMiseEnConformite })
  @Column({ type: 'enum', enum: StatutMiseEnConformite, default: StatutMiseEnConformite.EN_COURS })
  statut: StatutMiseEnConformite;

  @Column({ nullable: true })
  miseEnConformiteId: string;

  @ManyToOne('MiseEnConformite', 'etapes', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'miseEnConformiteId' })
  miseEnConformite: any;

  @Column({ nullable: true })
  mesureDeConformiteId: string;

  @ManyToOne('MesureDeConformite', { eager: true, nullable: true })
  @JoinColumn({ name: 'mesureDeConformiteId' })
  mesureDeConformite: any;

  @Column({ nullable: true })
  etapeMesureDeConformiteId: string;

  @ManyToOne('EtapeMesureDeConformite', { eager: true, nullable: true })
  @JoinColumn({ name: 'etapeMesureDeConformiteId' })
  etapeMesureDeConformite: any;
}
