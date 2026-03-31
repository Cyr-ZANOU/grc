import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export enum StatutAction {
    A_FAIRE = 'A_FAIRE',
    EN_COURS = 'EN_COURS',
    TERMINEE = 'TERMINEE',
}

export enum TypeAction {
    CORRECTIVE = 'CORRECTIVE',
    PREVENTIVE = 'PREVENTIVE',
    AMELIORATION = 'AMELIORATION',
}

@Entity()
export class ActionIncident {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  incidentId: string;

  @ManyToOne('Incident', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'incidentId' })
  incident: any;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ enum: TypeAction })
  @Column({ type: 'enum', enum: TypeAction, default: TypeAction.CORRECTIVE })
  type: TypeAction;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  responsable: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCible: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateRealisation: Date;

  @ApiProperty({ enum: StatutAction })
  @Column({ type: 'enum', enum: StatutAction, default: StatutAction.A_FAIRE })
  statut: StatutAction;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  commentaire: string;

  @ApiProperty()
  @CreateDateColumn()
  dateCreation: Date;
}
