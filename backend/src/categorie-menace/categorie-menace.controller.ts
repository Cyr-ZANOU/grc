import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CategorieMenaceService } from './categorie-menace.service';
import { CategorieMenace } from './categorie-menace.entity';
import { CreateCategorieMenaceDto } from './create-categorie-menace.dto';

@ApiTags('CategorieMenace')
@Controller('categorie-menace')
export class CategorieMenaceController {
  constructor(private readonly service: CategorieMenaceService) {}

  @Post()
  @ApiOperation({ summary: 'Creer une categorie de menace' })
  @ApiResponse({ type: CategorieMenace })
  create(@Body() createDto: CreateCategorieMenaceDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les categories de menace' })
  @ApiResponse({ type: [CategorieMenace] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Recuperer une categorie par uuid' })
  @ApiResponse({ type: CategorieMenace })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre a jour une categorie' })
  @ApiResponse({ type: CategorieMenace })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une categorie' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
