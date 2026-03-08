import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class ActifInformationnel {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  type: string;

  @Column({ name: 'organisationId', nullable: true })
  organisationId: string;

  @ApiProperty({ type: () => require('../organisation/organisation.entity').Organisation })
  @ManyToOne('Organisation', { eager: true, nullable: true })
  @JoinColumn({ name: 'organisationId' })
  organisation: any;
}
