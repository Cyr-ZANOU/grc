import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class MesureDeConformite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  name: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty({ type: () => require('../conformite/conformite.entity').Conformite })
  @ManyToOne('Conformite', { eager: true, nullable: true })
  @JoinColumn({ name: 'conformiteId' })
  conformite: any;
}
