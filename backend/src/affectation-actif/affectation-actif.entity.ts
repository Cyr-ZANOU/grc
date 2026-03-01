import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class AffectationActif {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateDebut: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateFin: Date;

  @ApiProperty({ type: () => require('../utilisateur/utilisateur.entity').Utilisateur })
  @ManyToOne('Utilisateur', { eager: true, nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'utilisateurId' })
  utilisateur: any;

  @ApiProperty({ type: () => require('../role/role.entity').Role })
  @ManyToOne('Role', { eager: true, nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'roleId' })
  role: any;

  @ApiProperty({ type: () => require('../actif-informationnel/actif-informationnel.entity').ActifInformationnel })
  @ManyToOne('ActifInformationnel', { eager: true, nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'actifId' })
  actif: any;
}
