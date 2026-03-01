"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditSubscriber = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const audit_log_service_1 = require("./audit-log.service");
let AuditSubscriber = class AuditSubscriber {
    dataSource;
    auditLogService;
    constructor(dataSource, auditLogService) {
        this.dataSource = dataSource;
        this.auditLogService = auditLogService;
        dataSource.subscribers.push(this);
    }
    afterInsert(event) {
        if (!event.metadata || !event.entity)
            return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'INSERT',
            after: event.entity,
        });
    }
    afterUpdate(event) {
        if (!event.metadata || !event.entity)
            return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'UPDATE',
            before: event.databaseEntity,
            after: event.entity,
        });
    }
    afterRemove(event) {
        if (!event.metadata)
            return;
        this.auditLogService.createLog({
            entityName: event.metadata.name,
            action: 'DELETE',
            before: event.entity || event.databaseEntity,
        });
    }
};
exports.AuditSubscriber = AuditSubscriber;
exports.AuditSubscriber = AuditSubscriber = __decorate([
    (0, common_1.Injectable)(),
    (0, typeorm_1.EventSubscriber)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource,
        audit_log_service_1.AuditLogService])
], AuditSubscriber);
//# sourceMappingURL=audit.subscriber.js.map