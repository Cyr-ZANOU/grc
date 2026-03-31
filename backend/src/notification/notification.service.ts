import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Cron } from '@nestjs/schedule';
import { Notification } from './notification.entity';
import { CreateNotificationDto } from './create-notification.dto';
import { TypeNotification, SeveriteNotification } from '../common/enums/notification.enum';
import { MiseEnConformite } from '../mise-en-conformite/mise-en-conformite.entity';
import { CampagneEvaluation } from '../campagne-evaluation/campagne-evaluation.entity';
import { Incident } from '../incident/incident.entity';
import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';
import { StatutCampagne } from '../common/enums/statut-campagne.enum';
import { StatutIncident } from '../common/enums/statut-incident.enum';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    @InjectRepository(Notification)
    private readonly repository: Repository<Notification>,
    @InjectRepository(MiseEnConformite)
    private readonly miseEnConformiteRepository: Repository<MiseEnConformite>,
    @InjectRepository(CampagneEvaluation)
    private readonly campagneRepository: Repository<CampagneEvaluation>,
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
  ) {}

  findAll() {
    return this.repository.find({
      order: { dateCreation: 'DESC' },
    });
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  findUnread() {
    return this.repository.find({
      where: { lue: false },
      order: { dateCreation: 'DESC' },
    });
  }

  async countUnread() {
    const count = await this.repository.count({ where: { lue: false } });
    return { count };
  }

  async markAsRead(id: string) {
    await this.repository.update(id, { lue: true });
    return this.findOne(id);
  }

  async markAllAsRead() {
    await this.repository.update({ lue: false }, { lue: true });
    return { success: true };
  }

  create(createDto: CreateNotificationDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }

  @Cron('0 */6 * * *')
  async generateAlerts() {
    this.logger.log('Génération automatique des alertes...');
    const now = new Date();

    // 1. Mise en conformité avec dateCible dépassée et statut != TERMINEE
    const misesEnRetard = await this.miseEnConformiteRepository.find({
      where: {
        dateCible: LessThan(now),
      },
    });
    for (const mise of misesEnRetard) {
      if (mise.statut === StatutMiseEnConformite.TERMINEE) continue;

      const existing = await this.repository.findOne({
        where: {
          type: TypeNotification.ECHEANCE,
          lien: `/mise-en-conformite/${mise.id}`,
          lue: false,
        },
      });
      if (!existing) {
        await this.repository.save(
          this.repository.create({
            type: TypeNotification.ECHEANCE,
            titre: `Échéance dépassée : mise en conformité`,
            message: `La mise en conformité "${mise.description || mise.id}" a dépassé sa date cible.`,
            severite: SeveriteNotification.WARNING,
            lien: `/mise-en-conformite/${mise.id}`,
          }),
        );
      }
    }

    // 2. Campagnes EN_COURS avec dateFin dépassée
    const campagnesEnRetard = await this.campagneRepository.find({
      where: {
        statut: StatutCampagne.EN_COURS,
        dateFin: LessThan(now),
      },
    });
    for (const campagne of campagnesEnRetard) {
      const existing = await this.repository.findOne({
        where: {
          type: TypeNotification.CAMPAGNE,
          lien: `/campagne-evaluation/${campagne.id}`,
          lue: false,
        },
      });
      if (!existing) {
        await this.repository.save(
          this.repository.create({
            type: TypeNotification.CAMPAGNE,
            titre: `Campagne en retard : ${campagne.nom || campagne.id}`,
            message: `La campagne "${campagne.nom || campagne.id}" est toujours en cours après sa date de fin.`,
            severite: SeveriteNotification.WARNING,
            lien: `/campagne-evaluation/${campagne.id}`,
          }),
        );
      }
    }

    // 3. Incidents DECLARE depuis plus de 2 jours
    const deuxJoursAvant = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
    const incidentsNonTraites = await this.incidentRepository.find({
      where: {
        statut: StatutIncident.DECLARE,
        dateDeclaration: LessThan(deuxJoursAvant),
      },
    });
    for (const incident of incidentsNonTraites) {
      const existing = await this.repository.findOne({
        where: {
          type: TypeNotification.INCIDENT,
          lien: `/incident/${incident.id}`,
          lue: false,
        },
      });
      if (!existing) {
        await this.repository.save(
          this.repository.create({
            type: TypeNotification.INCIDENT,
            titre: `Incident non traité : ${incident.titre || incident.id}`,
            message: `L'incident "${incident.titre || incident.id}" est déclaré depuis plus de 2 jours sans prise en charge.`,
            severite: SeveriteNotification.DANGER,
            lien: `/incident/${incident.id}`,
          }),
        );
      }
    }

    this.logger.log('Génération des alertes terminée.');
  }
}
