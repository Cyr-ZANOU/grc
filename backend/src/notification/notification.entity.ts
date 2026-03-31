import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { TypeNotification, SeveriteNotification } from '../common/enums/notification.enum';

@Entity()
export class Notification {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ enum: TypeNotification })
  @Column({ type: 'enum', enum: TypeNotification, default: TypeNotification.SYSTEME })
  type: TypeNotification;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  titre: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  message: string;

  @ApiProperty()
  @Column({ type: 'boolean', default: false })
  lue: boolean;

  @ApiProperty()
  @CreateDateColumn()
  dateCreation: Date;

  @ApiProperty()
  @Column({ type: 'varchar', nullable: true })
  lien: string;

  @ApiProperty({ enum: SeveriteNotification })
  @Column({ type: 'enum', enum: SeveriteNotification, default: SeveriteNotification.INFO })
  severite: SeveriteNotification;
}
