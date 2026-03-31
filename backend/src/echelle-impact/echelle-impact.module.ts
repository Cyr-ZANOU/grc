import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EchelleImpactService } from './echelle-impact.service';
import { EchelleImpactController } from './echelle-impact.controller';
import { EchelleImpact } from './echelle-impact.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EchelleImpact])],
  controllers: [EchelleImpactController],
  providers: [EchelleImpactService],
})
export class EchelleImpactModule {}
