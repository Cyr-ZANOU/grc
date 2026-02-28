import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NiveauDeCriticiteQualificationCriticiteService } from './niveau-de-criticite-qualification-criticite.service';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite.entity';
import { CreateNiveauDeCriticiteQualificationCriticiteDto } from './create-niveau-de-criticite-qualification-criticite.dto';

@ApiTags('NiveauDeCriticiteQualificationCriticite')
@Controller('niveau-de-criticite-qualification-criticite')
export class NiveauDeCriticiteQualificationCriticiteController {
  constructor(private readonly service: NiveauDeCriticiteQualificationCriticiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: NiveauDeCriticiteQualificationCriticite })
  create(@Body() createDto: CreateNiveauDeCriticiteQualificationCriticiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [NiveauDeCriticiteQualificationCriticite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: NiveauDeCriticiteQualificationCriticite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: NiveauDeCriticiteQualificationCriticite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
