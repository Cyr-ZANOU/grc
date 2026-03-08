import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';

@ApiTags('EvaluationConformite')
@Controller('evaluation-conformite')
export class EvaluationConformiteController {
  constructor(private readonly service: EvaluationConformiteService) { }

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: EvaluationConformite })
  create(@Body() createDto: CreateEvaluationConformiteDto) {
    return this.service.create(createDto);
  }

  @Post('save-note')
  @ApiOperation({ summary: 'Enregistrer une note et créer evaluation si necessaire' })
  saveNote(@Body() dto: { actifId: string; campagneId: string; qualificationId: string; niveauQualificationId: string; valeur: number }) {
    return this.service.saveNote(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [EvaluationConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Lister les évaluations par actif' })
  @ApiResponse({ type: [EvaluationConformite] })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: EvaluationConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: EvaluationConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
