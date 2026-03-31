import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MiseEnConformiteService } from './mise-en-conformite.service';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';

@ApiTags('MiseEnConformite')
@Controller('mise-en-conformite')
export class MiseEnConformiteController {
  constructor(private readonly service: MiseEnConformiteService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un plan de mise en conformité' })
  @ApiResponse({ type: MiseEnConformite })
  create(@Body() createDto: CreateMiseEnConformiteDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les plans' })
  @ApiResponse({ type: [MiseEnConformite] })
  findAll() {
    return this.service.findAll();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Récupérer les plans de mise en conformité d\'un actif' })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get('evaluation/:evaluationId')
  @ApiOperation({ summary: 'Récupérer le plan de mise en conformité d\'une évaluation' })
  findByEvaluation(@Param('evaluationId') evaluationId: string) {
    return this.service.findByEvaluation(evaluationId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un plan par uuid' })
  @ApiResponse({ type: MiseEnConformite })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post('init/:evaluationId/:actifId')
  @ApiOperation({ summary: 'Initialiser la mise en conformité depuis une évaluation' })
  initFromEvaluation(
    @Param('evaluationId') evaluationId: string,
    @Param('actifId') actifId: string,
  ) {
    return this.service.initFromEvaluation(evaluationId, actifId);
  }

  @Patch('etape/:etapeId/soumettre')
  @ApiOperation({ summary: 'Soumettre la preuve d\'une étape (EN_COURS → A_VALIDER)' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('preuve', {
    storage: diskStorage({
      destination: './uploads/preuves',
      filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + extname(file.originalname));
      },
    }),
  }))
  soumettrePreuve(
    @Param('etapeId') etapeId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.service.soumettrePreuve(etapeId, file);
  }

  @Patch('etape/:etapeId/valider')
  @ApiOperation({ summary: 'Valider une étape soumise (A_VALIDER → VALIDEE)' })
  validerEtape(@Param('etapeId') etapeId: string) {
    return this.service.validerEtape(etapeId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un plan' })
  @ApiResponse({ type: MiseEnConformite })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un plan' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
