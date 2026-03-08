import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NoteConformiteService } from './note-conformite.service';
import { NoteConformite } from './note-conformite.entity';
import { CreateNoteConformiteDto } from './create-note-conformite.dto';

@ApiTags('NoteConformite')
@Controller('note-conformite')
export class NoteConformiteController {
  constructor(private readonly service: NoteConformiteService) { }

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: NoteConformite })
  create(@Body() createDto: CreateNoteConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [NoteConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get('evaluation/:evaluationId')
  @ApiOperation({ summary: 'Lister les notes par évaluation' })
  @ApiResponse({ type: [NoteConformite] })
  findByEvaluationId(@Param('evaluationId') evaluationId: string) {
    return this.service.findByEvaluationId(evaluationId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: NoteConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: NoteConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
