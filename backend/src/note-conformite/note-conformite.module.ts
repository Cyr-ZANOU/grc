import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteConformiteService } from './note-conformite.service';
import { NoteConformiteController } from './note-conformite.controller';
import { NoteConformite } from './note-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NoteConformite])],
  controllers: [NoteConformiteController],
  providers: [NoteConformiteService]
})
export class NoteConformiteModule {}
