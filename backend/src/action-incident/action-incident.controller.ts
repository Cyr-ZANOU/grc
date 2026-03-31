import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ActionIncidentService } from './action-incident.service';
import { ActionIncident } from './action-incident.entity';
import { CreateActionIncidentDto } from './create-action-incident.dto';

@ApiTags('ActionIncident')
@Controller('action-incident')
export class ActionIncidentController {
  constructor(private readonly service: ActionIncidentService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une action corrective/préventive' })
  @ApiResponse({ type: ActionIncident })
  create(@Body() createDto: CreateActionIncidentDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les actions' })
  @ApiResponse({ type: [ActionIncident] })
  findAll() {
    return this.service.findAll();
  }

  @Get('incident/:incidentId')
  @ApiOperation({ summary: 'Lister les actions par incident' })
  @ApiResponse({ type: [ActionIncident] })
  findByIncident(@Param('incidentId') incidentId: string) {
    return this.service.findByIncident(incidentId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une action par uuid' })
  @ApiResponse({ type: ActionIncident })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une action' })
  @ApiResponse({ type: ActionIncident })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une action' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
