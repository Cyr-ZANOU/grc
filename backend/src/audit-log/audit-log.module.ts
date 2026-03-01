import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuditLog, AuditLogSchema } from './audit-log.schema';
import { AuditLogService } from './audit-log.service';
import { AuditLogController } from './audit-log.controller';
import { AuditSubscriber } from './audit.subscriber';

@Module({
    imports: [MongooseModule.forFeature([{ name: AuditLog.name, schema: AuditLogSchema }])],
    controllers: [AuditLogController],
    providers: [AuditLogService, AuditSubscriber],
    exports: [AuditLogService],
})
export class AuditLogModule { }
