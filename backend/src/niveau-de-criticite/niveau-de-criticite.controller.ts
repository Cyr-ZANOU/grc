import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NiveauDeCriticiteService } from './niveau-de-criticite.service';
import { NiveauDeCriticite } from './niveau-de-criticite.entity';
import { CreateNiveauDeCriticiteDto } from './create-niveau-de-criticite.dto';

@ApiTags('NiveauDeCriticite')
@Controller('niveau-de-criticite')
export class NiveauDeCriticiteController {
  constructor(private readonly service: NiveauDeCriticiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: NiveauDeCriticite })
  create(@Body() createDto: CreateNiveauDeCriticiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [NiveauDeCriticite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: NiveauDeCriticite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: NiveauDeCriticite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
