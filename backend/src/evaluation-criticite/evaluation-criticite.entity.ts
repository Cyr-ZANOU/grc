import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class EvaluationCriticite {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'float', nullable: true })
  ordre: number;

  @ApiProperty()
  @Column({ type: 'timestamp', nullable: true })
  dateEvaluation: Date;
}
