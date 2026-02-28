import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class MiseEnConformite {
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
}
