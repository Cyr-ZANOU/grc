import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EtapeMesureDeConformiteService } from './etape-mesure-de-conformite.service';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite.entity';
import { CreateEtapeMesureDeConformiteDto } from './create-etape-mesure-de-conformite.dto';

@ApiTags('EtapeMesureDeConformite')
@Controller('etape-mesure-de-conformite')
export class EtapeMesureDeConformiteController {
  constructor(private readonly service: EtapeMesureDeConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: EtapeMesureDeConformite })
  create(@Body() createDto: CreateEtapeMesureDeConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [EtapeMesureDeConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: EtapeMesureDeConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: EtapeMesureDeConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
