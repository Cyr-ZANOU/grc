import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MenaceService } from './menace.service';
import { Menace } from './menace.entity';
import { CreateMenaceDto } from './create-menace.dto';

@ApiTags('Menace')
@Controller('menace')
export class MenaceController {
  constructor(private readonly service: MenaceService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une menace' })
  @ApiResponse({ type: Menace })
  create(@Body() createDto: CreateMenaceDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les menaces' })
  @ApiResponse({ type: [Menace] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une menace par uuid' })
  @ApiResponse({ type: Menace })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une menace' })
  @ApiResponse({ type: Menace })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une menace' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
