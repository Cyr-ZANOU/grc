import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanTraitementService } from './plan-traitement.service';
import { PlanTraitementController } from './plan-traitement.controller';
import { PlanTraitement } from './plan-traitement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlanTraitement])],
  controllers: [PlanTraitementController],
  providers: [PlanTraitementService],
})
export class PlanTraitementModule {}
