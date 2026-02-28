import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QualificationCriticiteService } from './qualification-criticite.service';
import { QualificationCriticiteController } from './qualification-criticite.controller';
import { QualificationCriticite } from './qualification-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([QualificationCriticite])],
  controllers: [QualificationCriticiteController],
  providers: [QualificationCriticiteService]
})
export class QualificationCriticiteModule {}
