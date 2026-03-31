import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActifInformationnel } from '../actif-informationnel/actif-informationnel.entity';
import { EvaluationCriticite } from '../evaluation-criticite/evaluation-criticite.entity';
import { EvaluationConformite } from '../evaluation-conformite/evaluation-conformite.entity';
import { EvaluationRisque } from '../evaluation-risque/evaluation-risque.entity';
import { Incident } from '../incident/incident.entity';

@Injectable()
export class ExportImportService {
  constructor(
    @InjectRepository(ActifInformationnel)
    private readonly actifRepository: Repository<ActifInformationnel>,
    @InjectRepository(EvaluationCriticite)
    private readonly evaluationCriticiteRepository: Repository<EvaluationCriticite>,
    @InjectRepository(EvaluationConformite)
    private readonly evaluationConformiteRepository: Repository<EvaluationConformite>,
    @InjectRepository(EvaluationRisque)
    private readonly evaluationRisqueRepository: Repository<EvaluationRisque>,
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
  ) {}

  // ── Export Actifs ──────────────────────────────────────────────────────

  async exportActifsCsv(): Promise<string> {
    const actifs = await this.actifRepository.find({ relations: ['organisation'] });
    const header = 'nom;description;type;organisation';
    const rows = actifs.map((a) => {
      const orgNom = a.organisation ? a.organisation.nom : '';
      return [a.nom, a.description, a.type, orgNom]
        .map((v) => this.escapeCsvField(v))
        .join(';');
    });
    return [header, ...rows].join('\n');
  }

  // ── Export Evaluations Criticité ───────────────────────────────────────

  async exportEvaluationsCriticiteCsv(): Promise<string> {
    const evaluations = await this.evaluationCriticiteRepository.find({
      relations: ['actif', 'campagne'],
    });
    const header =
      'actif;campagne;scoreDisponibilite;scoreIntegrite;scoreConfidentialite;scoreTracabilite;scoreGlobal;niveauRisque;statut;dateEvaluation';
    const rows = evaluations.map((e) => {
      return [
        e.actif?.nom,
        e.campagne?.nom,
        e.scoreDisponibilite,
        e.scoreIntegrite,
        e.scoreConfidentialite,
        e.scoreTracabilite,
        e.scoreGlobal,
        e.niveauRisque,
        e.statut,
        e.dateEvaluation ? new Date(e.dateEvaluation).toISOString() : '',
      ]
        .map((v) => this.escapeCsvField(v))
        .join(';');
    });
    return [header, ...rows].join('\n');
  }

  // ── Export Evaluations Conformité ──────────────────────────────────────

  async exportEvaluationsConformiteCsv(): Promise<string> {
    const evaluations = await this.evaluationConformiteRepository.find({
      relations: ['actif', 'campagne'],
    });
    const header =
      'actif;campagne;scoreGlobal;tauxConformite;niveauConformite;nonConformites;statut;dateEvaluation';
    const rows = evaluations.map((e) => {
      return [
        e.actif?.nom,
        e.campagne?.nom,
        e.scoreGlobal,
        e.tauxConformite,
        e.niveauConformite,
        e.nonConformites,
        e.statut,
        e.dateEvaluation ? new Date(e.dateEvaluation).toISOString() : '',
      ]
        .map((v) => this.escapeCsvField(v))
        .join(';');
    });
    return [header, ...rows].join('\n');
  }

  // ── Export Evaluations Risque ──────────────────────────────────────────

  async exportEvaluationsRisqueCsv(): Promise<string> {
    const evaluations = await this.evaluationRisqueRepository.find({
      relations: ['actif', 'campagne'],
    });
    const header =
      'actif;campagne;scoreGlobal;niveauRisque;nombreRisquesCritiques;nombreRisquesEleves;nombreRisquesModeres;nombreRisquesFaibles;statut;dateEvaluation';
    const rows = evaluations.map((e) => {
      return [
        e.actif?.nom,
        e.campagne?.nom,
        e.scoreGlobal,
        e.niveauRisque,
        e.nombreRisquesCritiques,
        e.nombreRisquesEleves,
        e.nombreRisquesModeres,
        e.nombreRisquesFaibles,
        e.statut,
        e.dateEvaluation ? new Date(e.dateEvaluation).toISOString() : '',
      ]
        .map((v) => this.escapeCsvField(v))
        .join(';');
    });
    return [header, ...rows].join('\n');
  }

  // ── Export Incidents ───────────────────────────────────────────────────

  async exportIncidentsCsv(): Promise<string> {
    const incidents = await this.incidentRepository.find({ relations: ['actif'] });
    const header =
      'titre;description;categorie;severite;statut;dateDeclaration;dateDetection;dateResolution;dateCloture;actif';
    const rows = incidents.map((i) => {
      return [
        i.titre,
        i.description,
        i.categorie,
        i.severite,
        i.statut,
        i.dateDeclaration ? new Date(i.dateDeclaration).toISOString() : '',
        i.dateDetection ? new Date(i.dateDetection).toISOString() : '',
        i.dateResolution ? new Date(i.dateResolution).toISOString() : '',
        i.dateCloture ? new Date(i.dateCloture).toISOString() : '',
        i.actif?.nom,
      ]
        .map((v) => this.escapeCsvField(v))
        .join(';');
    });
    return [header, ...rows].join('\n');
  }

  // ── Import Actifs ──────────────────────────────────────────────────────

  async importActifsCsv(fileBuffer: Buffer): Promise<{ imported: number; errors: string[] }> {
    const content = fileBuffer.toString('utf-8');
    const lines = content
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length <= 1) {
      return { imported: 0, errors: ['Le fichier est vide ou ne contient que l\'en-tete.'] };
    }

    // Skip header row
    const dataLines = lines.slice(1);
    const errors: string[] = [];
    let imported = 0;

    for (let i = 0; i < dataLines.length; i++) {
      const lineNumber = i + 2; // +2 because header is line 1
      try {
        const separator = dataLines[i].includes(';') ? ';' : ',';
        const fields = this.parseCsvLine(dataLines[i], separator);

        if (fields.length < 2) {
          errors.push(`Ligne ${lineNumber}: nombre de colonnes insuffisant.`);
          continue;
        }

        const entity = this.actifRepository.create({
          nom: fields[0] || null,
          description: fields[1] || null,
          type: fields[2] || null,
          organisationId: null,
        } as any);

        await this.actifRepository.save(entity);
        imported++;
      } catch (err) {
        errors.push(`Ligne ${lineNumber}: ${err.message || err}`);
      }
    }

    return { imported, errors };
  }

  // ── Helpers ────────────────────────────────────────────────────────────

  private escapeCsvField(value: any): string {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (str.includes(';') || str.includes('"') || str.includes('\n')) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  private parseCsvLine(line: string, separator: string): string[] {
    const fields: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (inQuotes) {
        if (char === '"') {
          if (i + 1 < line.length && line[i + 1] === '"') {
            current += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          current += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === separator) {
          fields.push(current);
          current = '';
        } else {
          current += char;
        }
      }
    }
    fields.push(current);
    return fields;
  }
}
