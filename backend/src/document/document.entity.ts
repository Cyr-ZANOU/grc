import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { CategorieDocument } from '../common/enums/categorie-document.enum';

@Entity()
export class Document {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar' })
  nom: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty()
  @Column({ type: 'varchar' })
  fichier: string;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  mimeType: string;

  @ApiProperty()
  @Column({ type: 'int', nullable: true })
  taille: number;

  @ApiProperty({ enum: CategorieDocument })
  @Column({ type: 'enum', enum: CategorieDocument, default: CategorieDocument.AUTRE })
  categorie: CategorieDocument;

  @ApiProperty()
  @CreateDateColumn()
  dateUpload: Date;

  @Column({ name: 'actifId', nullable: true })
  actifId: string;

  @ApiProperty({ type: () => require('../actif-informationnel/actif-informationnel.entity').ActifInformationnel })
  @ManyToOne('ActifInformationnel', { eager: true, nullable: true })
  @JoinColumn({ name: 'actifId' })
  actif: any;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  uploadePar: string;
}
