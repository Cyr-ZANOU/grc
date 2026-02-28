import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QualificationConformiteService } from './qualification-conformite.service';
import { QualificationConformiteController } from './qualification-conformite.controller';
import { QualificationConformite } from './qualification-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([QualificationConformite])],
  controllers: [QualificationConformiteController],
  providers: [QualificationConformiteService]
})
export class QualificationConformiteModule {}
