import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CampagneEvaluationService } from './campagne-evaluation.service';
import { CampagneEvaluation } from './campagne-evaluation.entity';

@Controller('campagne-evaluation')
export class CampagneEvaluationController {
    constructor(private readonly campagneEvaluationService: CampagneEvaluationService) { }

    @Post()
    create(@Body() createCampagneEvaluationDto: Partial<CampagneEvaluation>) {
        return this.campagneEvaluationService.create(createCampagneEvaluationDto);
    }

    @Get()
    findAll() {
        return this.campagneEvaluationService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.campagneEvaluationService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateCampagneEvaluationDto: Partial<CampagneEvaluation>) {
        return this.campagneEvaluationService.update(id, updateCampagneEvaluationDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.campagneEvaluationService.remove(id);
    }
}
