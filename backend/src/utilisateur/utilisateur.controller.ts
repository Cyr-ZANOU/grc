import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UtilisateurService } from './utilisateur.service';
import { Utilisateur } from './utilisateur.entity';
import { CreateUtilisateurDto } from './create-utilisateur.dto';

@ApiTags('Utilisateur')
@Controller('utilisateur')
export class UtilisateurController {
  constructor(private readonly service: UtilisateurService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: Utilisateur })
  create(@Body() createDto: CreateUtilisateurDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [Utilisateur] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id/permissions')
  @ApiOperation({ summary: 'Récupérer les rôles et permissions d\'un utilisateur' })
  getPermissions(@Param('id') id: string) {
    return this.service.getPermissions(id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: Utilisateur })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: Utilisateur })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
