import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';

@ApiTags('EvaluationCriticite')
@Controller('evaluation-criticite')
export class EvaluationCriticiteController {
  constructor(private readonly service: EvaluationCriticiteService) { }

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: EvaluationCriticite })
  create(@Body() createDto: CreateEvaluationCriticiteDto) {
    return this.service.create(createDto);
  }

  @Post('save-note')
  @ApiOperation({ summary: 'Enregistrer une note et créer evaluation si necessaire' })
  saveNote(@Body() dto: { actifId: string; campagneId: string; qualificationId: string; niveauQualificationId: string; valeur: number }) {
    return this.service.saveNote(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [EvaluationCriticite] })
  findAll() {
    return this.service.findAll();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Lister les évaluations par actif' })
  @ApiResponse({ type: [EvaluationCriticite] })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: EvaluationCriticite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: EvaluationCriticite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
