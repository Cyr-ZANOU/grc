import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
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
}
