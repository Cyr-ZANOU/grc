import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActionIncidentService } from './action-incident.service';
import { ActionIncidentController } from './action-incident.controller';
import { ActionIncident } from './action-incident.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ActionIncident])],
  controllers: [ActionIncidentController],
  providers: [ActionIncidentService],
})
export class ActionIncidentModule {}
