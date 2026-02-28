import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatutService } from './statut.service';
import { StatutController } from './statut.controller';
import { Statut } from './statut.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Statut])],
  controllers: [StatutController],
  providers: [StatutService]
})
export class StatutModule {}
