import { DataSource, EntitySubscriberInterface, InsertEvent, UpdateEvent, RemoveEvent } from 'typeorm';
import { AuditLogService } from './audit-log.service';
export declare class AuditSubscriber implements EntitySubscriberInterface {
    private readonly dataSource;
    private readonly auditLogService;
    constructor(dataSource: DataSource, auditLogService: AuditLogService);
    afterInsert(event: InsertEvent<any>): void;
    afterUpdate(event: UpdateEvent<any>): void;
    afterRemove(event: RemoveEvent<any>): void;
}
