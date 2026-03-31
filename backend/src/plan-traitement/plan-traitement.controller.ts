import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PlanTraitementService } from './plan-traitement.service';
import { PlanTraitement } from './plan-traitement.entity';
import { CreatePlanTraitementDto } from './create-plan-traitement.dto';

@ApiTags('PlanTraitement')
@Controller('plan-traitement')
export class PlanTraitementController {
  constructor(private readonly service: PlanTraitementService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un plan de traitement' })
  @ApiResponse({ type: PlanTraitement })
  create(@Body() createDto: CreatePlanTraitementDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les plans de traitement' })
  @ApiResponse({ type: [PlanTraitement] })
  findAll() {
    return this.service.findAll();
  }

  @Get('note-risque/:noteRisqueId')
  @ApiOperation({ summary: 'Lister les plans par note de risque' })
  @ApiResponse({ type: [PlanTraitement] })
  findByNoteRisque(@Param('noteRisqueId') noteRisqueId: string) {
    return this.service.findByNoteRisque(noteRisqueId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un plan de traitement par uuid' })
  @ApiResponse({ type: PlanTraitement })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un plan de traitement' })
  @ApiResponse({ type: PlanTraitement })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un plan de traitement' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
