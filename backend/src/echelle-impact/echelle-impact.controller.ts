import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EchelleImpactService } from './echelle-impact.service';
import { EchelleImpact } from './echelle-impact.entity';
import { CreateEchelleImpactDto } from './create-echelle-impact.dto';

@ApiTags('EchelleImpact')
@Controller('echelle-impact')
export class EchelleImpactController {
  constructor(private readonly service: EchelleImpactService) {}

  @Post()
  @ApiOperation({ summary: 'Creer un niveau d\'impact' })
  @ApiResponse({ type: EchelleImpact })
  create(@Body() createDto: CreateEchelleImpactDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les niveaux d\'impact' })
  @ApiResponse({ type: [EchelleImpact] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Recuperer un niveau d\'impact par uuid' })
  @ApiResponse({ type: EchelleImpact })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre a jour un niveau d\'impact' })
  @ApiResponse({ type: EchelleImpact })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un niveau d\'impact' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
