import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutIncident, SeveriteIncident } from '../common/enums/statut-incident.enum';

@Entity()
export class Incident {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  titre: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  categorie: string;

  @ApiProperty({ enum: SeveriteIncident })
  @Column({ type: 'enum', enum: SeveriteIncident, default: SeveriteIncident.MODERE })
  severite: SeveriteIncident;

  @ApiProperty({ enum: StatutIncident })
  @Column({ type: 'enum', enum: StatutIncident, default: StatutIncident.DECLARE })
  statut: StatutIncident;

  @ApiProperty()
  @CreateDateColumn()
  dateDeclaration: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateDetection: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateResolution: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCloture: Date;

  @Column({ nullable: true })
  actifId: string;

  @ManyToOne('ActifInformationnel', { nullable: true, eager: true })
  @JoinColumn({ name: 'actifId' })
  actif: any;

  @Column({ nullable: true })
  menaceId: string;

  @ManyToOne('Menace', { nullable: true, eager: true })
  @JoinColumn({ name: 'menaceId' })
  menace: any;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  declarePar: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  responsable: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  impact: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  actionImmediate: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  causeRacine: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  leconsTirees: string;
}
