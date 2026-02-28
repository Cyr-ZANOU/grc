import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class NoteConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  valeur: number;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateNote: Date;
}
