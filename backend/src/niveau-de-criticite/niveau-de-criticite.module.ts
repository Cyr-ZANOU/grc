import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NiveauDeCriticiteService } from './niveau-de-criticite.service';
import { NiveauDeCriticiteController } from './niveau-de-criticite.controller';
import { NiveauDeCriticite } from './niveau-de-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NiveauDeCriticite])],
  controllers: [NiveauDeCriticiteController],
  providers: [NiveauDeCriticiteService]
})
export class NiveauDeCriticiteModule {}
