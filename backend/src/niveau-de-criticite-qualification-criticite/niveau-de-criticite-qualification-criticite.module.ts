import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NiveauDeCriticiteQualificationCriticiteService } from './niveau-de-criticite-qualification-criticite.service';
import { NiveauDeCriticiteQualificationCriticiteController } from './niveau-de-criticite-qualification-criticite.controller';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NiveauDeCriticiteQualificationCriticite])],
  controllers: [NiveauDeCriticiteQualificationCriticiteController],
  providers: [NiveauDeCriticiteQualificationCriticiteService]
})
export class NiveauDeCriticiteQualificationCriticiteModule {}
