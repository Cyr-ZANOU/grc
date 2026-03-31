import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MenaceEchelleProbabiliteService } from './menace-echelle-probabilite.service';
import { MenaceEchelleProbabilite } from './menace-echelle-probabilite.entity';
import { CreateMenaceEchelleProbabiliteDto } from './create-menace-echelle-probabilite.dto';

@ApiTags('MenaceEchelleProbabilite')
@Controller('menace-echelle-probabilite')
export class MenaceEchelleProbabiliteController {
  constructor(private readonly service: MenaceEchelleProbabiliteService) {}

  @Post()
  @ApiOperation({ summary: 'Creer une correspondance menace-probabilite' })
  @ApiResponse({ type: MenaceEchelleProbabilite })
  create(@Body() createDto: CreateMenaceEchelleProbabiliteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les correspondances' })
  @ApiResponse({ type: [MenaceEchelleProbabilite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Recuperer une correspondance par uuid' })
  @ApiResponse({ type: MenaceEchelleProbabilite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre a jour une correspondance' })
  @ApiResponse({ type: MenaceEchelleProbabilite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une correspondance' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
