import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NiveauConformiteService } from './niveau-conformite.service';
import { CreateNiveauConformiteDto } from './create-niveau-conformite.dto';

@Controller('niveau-conformite')
export class NiveauConformiteController {
    constructor(private readonly service: NiveauConformiteService) { }
    @Post() create(@Body() dto: CreateNiveauConformiteDto) { return this.service.create(dto); }
    @Get() findAll() { return this.service.findAll(); }
    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Patch(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
    @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
