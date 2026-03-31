import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { ActionValidation } from '../common/enums/action-validation.enum';

@Entity()
export class CommentaireValidation {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Type d\'entité (ex: evaluation-criticite, evaluation-conformite, evaluation-risque, mise-en-conformite)' })
  @Column({ type: 'varchar' })
  entiteType: string;

  @ApiProperty({ description: 'UUID de l\'entité concernée' })
  @Column({ type: 'varchar' })
  entiteId: string;

  @ApiProperty({ enum: ActionValidation })
  @Column({ type: 'enum', enum: ActionValidation, default: ActionValidation.COMMENTAIRE })
  action: ActionValidation;

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true })
  commentaire: string;

  @ApiProperty({ nullable: true })
  @Column({ type: 'varchar', nullable: true })
  auteur: string;

  @ApiProperty()
  @CreateDateColumn()
  dateAction: Date;
}
