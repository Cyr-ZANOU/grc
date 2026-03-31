import {
  Controller, Get, Post, Body, Patch, Param, Delete,
  UseInterceptors, UploadedFile, Res, StreamableFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { DocumentService } from './document.service';
import { Document } from './document.entity';
import { CreateDocumentDto } from './create-document.dto';
import { CategorieDocument } from '../common/enums/categorie-document.enum';
// Response type avoided for isolatedModules
import * as fs from 'fs';
import * as path from 'path';

@ApiTags('Document')
@Controller('document')
export class DocumentController {
  constructor(private readonly service: DocumentService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Uploader un document avec métadonnées' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        nom: { type: 'string' },
        description: { type: 'string' },
        categorie: { type: 'string', enum: Object.values(CategorieDocument) },
        actifId: { type: 'string' },
        uploadePar: { type: 'string' },
      },
    },
  })
  @ApiResponse({ type: Document })
  @UseInterceptors(FileInterceptor('file', { dest: './uploads' }))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreateDocumentDto,
  ) {
    const createDto: any = {
      nom: body.nom || file.originalname,
      description: body.description || undefined,
      fichier: file.filename,
      mimeType: file.mimetype,
      taille: file.size,
      categorie: body.categorie || CategorieDocument.AUTRE,
      actifId: body.actifId || undefined,
      uploadePar: body.uploadePar || undefined,
    };
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les documents' })
  @ApiResponse({ type: [Document] })
  findAll() {
    return this.service.findAll();
  }

  @Get('actif/:actifId')
  @ApiOperation({ summary: 'Lister les documents par actif' })
  @ApiResponse({ type: [Document] })
  findByActif(@Param('actifId') actifId: string) {
    return this.service.findByActif(actifId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un document par uuid' })
  @ApiResponse({ type: Document })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Get(':id/download')
  @ApiOperation({ summary: 'Télécharger le fichier du document' })
  async download(@Param('id') id: string, @Res() res: any) {
    const doc = await this.service.findOne(id);
    const filePath = path.join(process.cwd(), 'uploads', doc.fichier);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Fichier introuvable sur le disque' });
    }

    res.set({
      'Content-Type': doc.mimeType || 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${encodeURIComponent(doc.nom)}"`,
    });

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour les métadonnées du document' })
  @ApiResponse({ type: Document })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un document (fichier + enregistrement)' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
