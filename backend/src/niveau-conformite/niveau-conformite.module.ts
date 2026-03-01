import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NiveauConformiteService } from './niveau-conformite.service';
import { NiveauConformiteController } from './niveau-conformite.controller';
import { NiveauConformite } from './niveau-conformite.entity';

@Module({
    imports: [TypeOrmModule.forFeature([NiveauConformite])],
    controllers: [NiveauConformiteController],
    providers: [NiveauConformiteService],
    exports: [NiveauConformiteService],
})
export class NiveauConformiteModule { }
