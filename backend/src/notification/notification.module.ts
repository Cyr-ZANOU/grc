import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { Notification } from './notification.entity';
import { MiseEnConformite } from '../mise-en-conformite/mise-en-conformite.entity';
import { CampagneEvaluation } from '../campagne-evaluation/campagne-evaluation.entity';
import { Incident } from '../incident/incident.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Notification,
      MiseEnConformite,
      CampagneEvaluation,
      Incident,
    ]),
  ],
  controllers: [NotificationController],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}
