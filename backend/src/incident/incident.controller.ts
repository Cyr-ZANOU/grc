import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IncidentService } from './incident.service';
import { Incident } from './incident.entity';
import { CreateIncidentDto } from './create-incident.dto';

@ApiTags('Incident')
@Controller('incident')
export class IncidentController {
  constructor(private readonly service: IncidentService) {}

  @Post()
  @ApiOperation({ summary: 'Déclarer un incident' })
  @ApiResponse({ type: Incident })
  create(@Body() createDto: CreateIncidentDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les incidents' })
  @ApiResponse({ type: [Incident] })
  findAll() {
    return this.service.findAll();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Statistiques des incidents' })
  stats() {
    return this.service.stats();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Lister les incidents par actif' })
  @ApiResponse({ type: [Incident] })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un incident par uuid' })
  @ApiResponse({ type: Incident })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un incident' })
  @ApiResponse({ type: Incident })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un incident' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
