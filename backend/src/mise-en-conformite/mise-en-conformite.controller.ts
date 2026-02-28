import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MiseEnConformiteService } from './mise-en-conformite.service';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';

@ApiTags('MiseEnConformite')
@Controller('mise-en-conformite')
export class MiseEnConformiteController {
  constructor(private readonly service: MiseEnConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: MiseEnConformite })
  create(@Body() createDto: CreateMiseEnConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [MiseEnConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: MiseEnConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: MiseEnConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
