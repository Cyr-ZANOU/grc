import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Permission {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  code: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;
}
