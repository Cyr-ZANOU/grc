import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuditLogService } from './audit-log.service';

@ApiTags('Audit Logs')
@Controller('audit-log')
export class AuditLogController {
    constructor(private readonly auditLogService: AuditLogService) { }

    @Get()
    @ApiOperation({ summary: 'Lister les journaux d audit (MongoDB)' })
    @ApiResponse({ description: 'Liste décroissante des logs d audit' })
    findAll() {
        return this.auditLogService.findAllLogs();
    }
}
