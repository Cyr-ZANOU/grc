import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NiveauDeConformiteQualificationConformiteService } from './niveau-de-conformite-qualification-conformite.service';
import { NiveauDeConformiteQualificationConformiteController } from './niveau-de-conformite-qualification-conformite.controller';
import { NiveauDeConformiteQualificationConformite } from './niveau-de-conformite-qualification-conformite.entity';

@Module({
    imports: [TypeOrmModule.forFeature([NiveauDeConformiteQualificationConformite])],
    controllers: [NiveauDeConformiteQualificationConformiteController],
    providers: [NiveauDeConformiteQualificationConformiteService],
    exports: [NiveauDeConformiteQualificationConformiteService],
})
export class NiveauDeConformiteQualificationConformiteModule { }
