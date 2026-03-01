import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Organisation {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty({ type: () => Organisation, required: false })
  @ManyToOne(() => Organisation, (organisation) => organisation.children, { nullable: true })
  parent: Organisation;

  @ApiProperty({ type: () => [Organisation], required: false })
  @OneToMany(() => Organisation, (organisation) => organisation.parent)
  children: Organisation[];

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateCreation: Date;
}
