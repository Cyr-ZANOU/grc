import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AffectationActifService } from './affectation-actif.service';
import { AffectationActifController } from './affectation-actif.controller';
import { AffectationActif } from './affectation-actif.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AffectationActif])],
  controllers: [AffectationActifController],
  providers: [AffectationActifService]
})
export class AffectationActifModule {}
