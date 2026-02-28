import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CriticiteService } from './criticite.service';
import { CriticiteController } from './criticite.controller';
import { Criticite } from './criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Criticite])],
  controllers: [CriticiteController],
  providers: [CriticiteService]
})
export class CriticiteModule {}
