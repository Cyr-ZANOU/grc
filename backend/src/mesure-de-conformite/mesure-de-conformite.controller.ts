import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MesureDeConformiteService } from './mesure-de-conformite.service';
import { MesureDeConformite } from './mesure-de-conformite.entity';
import { CreateMesureDeConformiteDto } from './create-mesure-de-conformite.dto';

@ApiTags('MesureDeConformite')
@Controller('mesure-de-conformite')
export class MesureDeConformiteController {
  constructor(private readonly service: MesureDeConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: MesureDeConformite })
  create(@Body() createDto: CreateMesureDeConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [MesureDeConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: MesureDeConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: MesureDeConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
