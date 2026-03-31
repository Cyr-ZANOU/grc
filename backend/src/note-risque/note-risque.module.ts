import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteRisqueService } from './note-risque.service';
import { NoteRisqueController } from './note-risque.controller';
import { NoteRisque } from './note-risque.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NoteRisque])],
  controllers: [NoteRisqueController],
  providers: [NoteRisqueService],
})
export class NoteRisqueModule {}
