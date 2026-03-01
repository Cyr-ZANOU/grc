import { Model } from 'mongoose';
import { AuditLog } from './audit-log.schema';
export declare class AuditLogService {
    private readonly auditLogModel;
    constructor(auditLogModel: Model<AuditLog>);
    createLog(data: Partial<AuditLog>): Promise<AuditLog>;
    findAllLogs(): Promise<AuditLog[]>;
}
