import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NoteRisqueService } from './note-risque.service';
import { NoteRisque } from './note-risque.entity';
import { CreateNoteRisqueDto } from './create-note-risque.dto';

@ApiTags('NoteRisque')
@Controller('note-risque')
export class NoteRisqueController {
  constructor(private readonly service: NoteRisqueService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une note de risque' })
  @ApiResponse({ type: NoteRisque })
  create(@Body() createDto: CreateNoteRisqueDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les notes de risque' })
  @ApiResponse({ type: [NoteRisque] })
  findAll() {
    return this.service.findAll();
  }

  @Get('evaluation/:evaluationId')
  @ApiOperation({ summary: 'Lister les notes par évaluation' })
  @ApiResponse({ type: [NoteRisque] })
  findByEvaluation(@Param('evaluationId') evaluationId: string) {
    return this.service.findByEvaluation(evaluationId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une note de risque par uuid' })
  @ApiResponse({ type: NoteRisque })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une note de risque' })
  @ApiResponse({ type: NoteRisque })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une note de risque' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
