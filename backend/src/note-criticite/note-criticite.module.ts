import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteCriticiteService } from './note-criticite.service';
import { NoteCriticiteController } from './note-criticite.controller';
import { NoteCriticite } from './note-criticite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NoteCriticite])],
  controllers: [NoteCriticiteController],
  providers: [NoteCriticiteService]
})
export class NoteCriticiteModule {}
