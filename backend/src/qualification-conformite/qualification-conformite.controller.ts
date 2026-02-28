import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { QualificationConformiteService } from './qualification-conformite.service';
import { QualificationConformite } from './qualification-conformite.entity';
import { CreateQualificationConformiteDto } from './create-qualification-conformite.dto';

@ApiTags('QualificationConformite')
@Controller('qualification-conformite')
export class QualificationConformiteController {
  constructor(private readonly service: QualificationConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: QualificationConformite })
  create(@Body() createDto: CreateQualificationConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [QualificationConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: QualificationConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: QualificationConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
