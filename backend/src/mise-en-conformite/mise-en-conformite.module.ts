import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MiseEnConformiteService } from './mise-en-conformite.service';
import { MiseEnConformiteController } from './mise-en-conformite.controller';
import { MiseEnConformite } from './mise-en-conformite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MiseEnConformite])],
  controllers: [MiseEnConformiteController],
  providers: [MiseEnConformiteService]
})
export class MiseEnConformiteModule {}
