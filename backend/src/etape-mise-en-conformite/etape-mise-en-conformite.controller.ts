import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EtapeMiseEnConformiteService } from './etape-mise-en-conformite.service';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite.entity';
import { CreateEtapeMiseEnConformiteDto } from './create-etape-mise-en-conformite.dto';

@ApiTags('EtapeMiseEnConformite')
@Controller('etape-mise-en-conformite')
export class EtapeMiseEnConformiteController {
  constructor(private readonly service: EtapeMiseEnConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: EtapeMiseEnConformite })
  create(@Body() createDto: CreateEtapeMiseEnConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [EtapeMiseEnConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: EtapeMiseEnConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: EtapeMiseEnConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
