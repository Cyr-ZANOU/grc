import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NiveauDeConformiteQualificationConformiteService } from './niveau-de-conformite-qualification-conformite.service';
import { CreateNiveauDeConformiteQualificationConformiteDto } from './create-niveau-de-conformite-qualification-conformite.dto';

@Controller('niveau-de-conformite-qualification-conformite')
export class NiveauDeConformiteQualificationConformiteController {
    constructor(private readonly service: NiveauDeConformiteQualificationConformiteService) { }

    @Post()
    create(@Body() dto: CreateNiveauDeConformiteQualificationConformiteDto) {
        return this.service.create(dto);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: any) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }
}
