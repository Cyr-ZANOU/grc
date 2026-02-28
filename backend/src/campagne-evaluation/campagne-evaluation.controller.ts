import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CampagneEvaluationService } from './campagne-evaluation.service';
import { CampagneEvaluation } from './campagne-evaluation.entity';
import { CreateCampagneEvaluationDto } from './create-campagne-evaluation.dto';

@ApiTags('CampagneEvaluation')
@Controller('campagne-evaluation')
export class CampagneEvaluationController {
  constructor(private readonly service: CampagneEvaluationService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: CampagneEvaluation })
  create(@Body() createDto: CreateCampagneEvaluationDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [CampagneEvaluation] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: CampagneEvaluation })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: CampagneEvaluation })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
