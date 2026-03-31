import { Injectable } from '@nestjs/common';
import { DataSource, EntitySubscriberInterface, EventSubscriber, InsertEvent, UpdateEvent, RemoveEvent } from 'typeorm';
import { AuditLogService } from './audit-log.service';
import { auditStorage } from './audit-context';

@Injectable()
@EventSubscriber()
export class AuditSubscriber implements EntitySubscriberInterface {
    constructor(
        private readonly dataSource: DataSource,
        private readonly auditLogService: AuditLogService,
    ) {
        dataSource.subscribers.push(this);
    }

    private getUserName(): string {
        return auditStorage.getStore()?.userName || 'Système';
    }

    afterInsert(event: InsertEvent<any>) {
        if (!event.metadata || !event.entity) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'INSERT',
            userName: this.getUserName(),
            after: event.entity,
        });
    }

    afterUpdate(event: UpdateEvent<any>) {
        if (!event.metadata || !event.entity) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'UPDATE',
            userName: this.getUserName(),
            before: event.databaseEntity,
            after: event.entity,
        });
    }

    afterRemove(event: RemoveEvent<any>) {
        if (!event.metadata) return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'DELETE',
            userName: this.getUserName(),
            before: event.entity || event.databaseEntity,
        });
    }
}
