import { Injectable } from '@nestjs/common';
import { DataSource, EntitySubscriberInterface, EventSubscriber, InsertEvent, UpdateEvent, RemoveEvent } from 'typeorm';
import { AuditLogService } from './audit-log.service';

@Injectable()
@EventSubscriber()
export class AuditSubscriber implements EntitySubscriberInterface {
    constructor(
        private readonly dataSource: DataSource,
        private readonly auditLogService: AuditLogService,
    ) {
        dataSource.subscribers.push(this);
    }

    afterInsert(event: InsertEvent<any>) {
        // Only log our main entities, avoid typeorm internal stuff if any
        if (!event.metadata || !event.entity) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'INSERT',
            after: event.entity,
        });
    }

    afterUpdate(event: UpdateEvent<any>) {
        if (!event.metadata || !event.entity) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'UPDATE',
            before: event.databaseEntity, // Previous state
            after: event.entity,          // Updated data
        });
    }

    afterRemove(event: RemoveEvent<any>) {
        if (!event.metadata) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'DELETE',
            before: event.entity || event.databaseEntity,
        });
    }
}
