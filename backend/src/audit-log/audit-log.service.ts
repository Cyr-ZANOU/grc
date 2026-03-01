import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog } from './audit-log.schema';

@Injectable()
export class AuditLogService {
    constructor(
        @InjectModel(AuditLog.name) private readonly auditLogModel: Model<AuditLog>,
    ) { }

    async createLog(data: Partial<AuditLog>): Promise<AuditLog> {
        const createdLog = new this.auditLogModel(data);
        return createdLog.save();
    }

    async findAllLogs(): Promise<AuditLog[]> {
        return this.auditLogModel.find().sort({ createdAt: -1 }).exec();
    }
}
