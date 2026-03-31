import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { StatutTraitementRisque, TypeTraitementRisque } from '../common/enums/statut-traitement-risque.enum';

@Entity()
export class PlanTraitement {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  noteRisqueId: string;

  @ManyToOne('NoteRisque', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'noteRisqueId' })
  noteRisque: any;

  @ApiProperty({ enum: TypeTraitementRisque })
  @Column({ type: 'enum', enum: TypeTraitementRisque, default: TypeTraitementRisque.ATTENUER })
  typeTraitement: TypeTraitementRisque;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  responsable: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCible: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateRealisation: Date;

  @ApiProperty({ enum: StatutTraitementRisque })
  @Column({ type: 'enum', enum: StatutTraitementRisque, default: StatutTraitementRisque.A_TRAITER })
  statut: StatutTraitementRisque;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  risqueResiduel: number;
}
