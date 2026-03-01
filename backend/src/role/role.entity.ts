import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Role {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  nom: string;

  @ApiProperty({ type: () => require('../permission/permission.entity').Permission, isArray: true })
  @ManyToMany('Permission', { eager: true })
  @JoinTable({ name: 'role_permissions' })
  permissions: any[];
}
