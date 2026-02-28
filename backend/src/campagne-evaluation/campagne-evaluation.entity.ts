import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class CampagneEvaluation {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateDebut: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateFin: Date;
}
