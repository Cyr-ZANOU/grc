import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EchelleProbabiliteService } from './echelle-probabilite.service';
import { EchelleProbabilite } from './echelle-probabilite.entity';
import { CreateEchelleProbabiliteDto } from './create-echelle-probabilite.dto';

@ApiTags('EchelleProbabilite')
@Controller('echelle-probabilite')
export class EchelleProbabiliteController {
  constructor(private readonly service: EchelleProbabiliteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un niveau de probabilité' })
  @ApiResponse({ type: EchelleProbabilite })
  create(@Body() createDto: CreateEchelleProbabiliteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les niveaux de probabilité' })
  @ApiResponse({ type: [EchelleProbabilite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un niveau de probabilité par uuid' })
  @ApiResponse({ type: EchelleProbabilite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un niveau de probabilité' })
  @ApiResponse({ type: EchelleProbabilite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un niveau de probabilité' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
