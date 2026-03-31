import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { AuditLogService } from './audit-log.service';

@ApiTags('Audit Logs')
@Controller('audit-log')
export class AuditLogController {
    constructor(private readonly auditLogService: AuditLogService) { }

    @Get()
    @ApiOperation({ summary: 'Lister les journaux d audit paginés (MongoDB)' })
    @ApiQuery({ name: 'page', required: false })
    @ApiQuery({ name: 'limit', required: false })
    @ApiQuery({ name: 'action', required: false })
    @ApiQuery({ name: 'entityName', required: false })
    @ApiQuery({ name: 'search', required: false })
    findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('action') action?: string,
        @Query('entityName') entityName?: string,
        @Query('search') search?: string,
    ) {
        return this.auditLogService.findPaginated(
            page ? parseInt(page) : 1,
            limit ? parseInt(limit) : 20,
            action,
            entityName,
            search,
        );
    }
}
