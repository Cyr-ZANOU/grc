import {
  Controller,
  Get,
  Post,
  Res,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
// Response type inline to avoid isolatedModules issue
import { ExportImportService } from './export-import.service';

@ApiTags('ExportImport')
@Controller('export-import')
export class ExportImportController {
  constructor(private readonly service: ExportImportService) {}

  // ── Export Actifs CSV ──────────────────────────────────────────────────

  @Get('actifs/csv')
  @ApiOperation({ summary: 'Exporter tous les actifs informationnels en CSV' })
  @ApiResponse({ status: 200, description: 'Fichier CSV des actifs' })
  async exportActifsCsv(@Res() res: any) {
    const csv = await this.service.exportActifsCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="actifs.csv"');
    res.send('\uFEFF' + csv); // BOM for Excel UTF-8
  }

  // ── Export Evaluations Criticité CSV ───────────────────────────────────

  @Get('evaluations-criticite/csv')
  @ApiOperation({ summary: 'Exporter les evaluations de criticite en CSV' })
  @ApiResponse({ status: 200, description: 'Fichier CSV des evaluations de criticite' })
  async exportEvaluationsCriticiteCsv(@Res() res: any) {
    const csv = await this.service.exportEvaluationsCriticiteCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="evaluations-criticite.csv"');
    res.send('\uFEFF' + csv);
  }

  // ── Export Evaluations Conformité CSV ──────────────────────────────────

  @Get('evaluations-conformite/csv')
  @ApiOperation({ summary: 'Exporter les evaluations de conformite en CSV' })
  @ApiResponse({ status: 200, description: 'Fichier CSV des evaluations de conformite' })
  async exportEvaluationsConformiteCsv(@Res() res: any) {
    const csv = await this.service.exportEvaluationsConformiteCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="evaluations-conformite.csv"');
    res.send('\uFEFF' + csv);
  }

  // ── Export Evaluations Risque CSV ──────────────────────────────────────

  @Get('evaluations-risque/csv')
  @ApiOperation({ summary: 'Exporter les evaluations de risque en CSV' })
  @ApiResponse({ status: 200, description: 'Fichier CSV des evaluations de risque' })
  async exportEvaluationsRisqueCsv(@Res() res: any) {
    const csv = await this.service.exportEvaluationsRisqueCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="evaluations-risque.csv"');
    res.send('\uFEFF' + csv);
  }

  // ── Export Incidents CSV ───────────────────────────────────────────────

  @Get('incidents/csv')
  @ApiOperation({ summary: 'Exporter les incidents en CSV' })
  @ApiResponse({ status: 200, description: 'Fichier CSV des incidents' })
  async exportIncidentsCsv(@Res() res: any) {
    const csv = await this.service.exportIncidentsCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="incidents.csv"');
    res.send('\uFEFF' + csv);
  }

  // ── Import Actifs CSV ──────────────────────────────────────────────────

  @Post('actifs/import')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Importer des actifs informationnels depuis un fichier CSV' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Resultat de l\'import',
    schema: {
      type: 'object',
      properties: {
        imported: { type: 'number' },
        errors: { type: 'array', items: { type: 'string' } },
      },
    },
  })
  async importActifsCsv(@UploadedFile() file: Express.Multer.File) {
    return this.service.importActifsCsv(file.buffer);
  }
}
