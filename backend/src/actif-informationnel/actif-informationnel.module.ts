import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActifInformationnelService } from './actif-informationnel.service';
import { ActifInformationnelController } from './actif-informationnel.controller';
import { ActifInformationnel } from './actif-informationnel.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ActifInformationnel])],
  controllers: [ActifInformationnelController],
  providers: [ActifInformationnelService]
})
export class ActifInformationnelModule {}
