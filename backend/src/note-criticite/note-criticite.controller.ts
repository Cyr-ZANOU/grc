import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NoteCriticiteService } from './note-criticite.service';
import { NoteCriticite } from './note-criticite.entity';
import { CreateNoteCriticiteDto } from './create-note-criticite.dto';

@ApiTags('NoteCriticite')
@Controller('note-criticite')
export class NoteCriticiteController {
  constructor(private readonly service: NoteCriticiteService) { }

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: NoteCriticite })
  create(@Body() createDto: CreateNoteCriticiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [NoteCriticite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: NoteCriticite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Get('evaluation/:evaluationId')
  @ApiOperation({ summary: 'Lister les notes par evaluation' })
  @ApiResponse({ type: [NoteCriticite] })
  findByEvaluationId(@Param('evaluationId') evaluationId: string) {
    return this.service.findByEvaluationId(evaluationId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: NoteCriticite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
