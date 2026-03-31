import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CommentaireValidationService } from './commentaire-validation.service';
import { CommentaireValidation } from './commentaire-validation.entity';
import { CreateCommentaireValidationDto } from './create-commentaire-validation.dto';

@ApiTags('Commentaire Validation')
@Controller('commentaire-validation')
export class CommentaireValidationController {
  constructor(private readonly service: CommentaireValidationService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un commentaire ou action de validation' })
  @ApiResponse({ type: CommentaireValidation })
  create(@Body() createDto: CreateCommentaireValidationDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les commentaires de validation' })
  @ApiResponse({ type: [CommentaireValidation] })
  findAll() {
    return this.service.findAll();
  }

  @Get('entite/:type/:id')
  @ApiOperation({ summary: 'Historique de validation pour une entité' })
  getHistorique(@Param('type') type: string, @Param('id') id: string) {
    return this.service.getHistorique(type, id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un commentaire de validation par uuid' })
  @ApiResponse({ type: CommentaireValidation })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un commentaire de validation' })
  @ApiResponse({ type: CommentaireValidation })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un commentaire de validation' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
