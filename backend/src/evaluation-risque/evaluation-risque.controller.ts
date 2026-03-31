import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EvaluationRisqueService } from './evaluation-risque.service';
import { EvaluationRisque } from './evaluation-risque.entity';
import { CreateEvaluationRisqueDto } from './create-evaluation-risque.dto';

@ApiTags('EvaluationRisque')
@Controller('evaluation-risque')
export class EvaluationRisqueController {
  constructor(private readonly service: EvaluationRisqueService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une évaluation de risque' })
  @ApiResponse({ type: EvaluationRisque })
  create(@Body() createDto: CreateEvaluationRisqueDto) {
    return this.service.create(createDto);
  }

  @Post('save-note')
  @ApiOperation({ summary: 'Enregistrer une note de risque et créer évaluation si nécessaire' })
  saveNote(
    @Body()
    dto: {
      actifId: string;
      campagneId: string;
      menaceId: string;
      probabilite: number;
      impact: number;
      commentaire?: string;
    },
  ) {
    return this.service.saveNote(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les évaluations de risque' })
  @ApiResponse({ type: [EvaluationRisque] })
  findAll() {
    return this.service.findAll();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Lister les évaluations de risque par actif' })
  @ApiResponse({ type: [EvaluationRisque] })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une évaluation de risque par uuid' })
  @ApiResponse({ type: EvaluationRisque })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une évaluation de risque' })
  @ApiResponse({ type: EvaluationRisque })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une évaluation de risque' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
