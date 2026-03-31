import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentaireValidationService } from './commentaire-validation.service';
import { CommentaireValidationController } from './commentaire-validation.controller';
import { CommentaireValidation } from './commentaire-validation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CommentaireValidation])],
  controllers: [CommentaireValidationController],
  providers: [CommentaireValidationService],
  exports: [CommentaireValidationService],
})
export class CommentaireValidationModule {}
