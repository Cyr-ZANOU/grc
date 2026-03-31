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

    async findPaginated(page: number = 1, limit: number = 20, action?: string, entityName?: string, search?: string) {
        const filter: any = {};
        if (action) filter.action = action;
        if (entityName) filter.entityName = entityName;
        if (search) {
            filter.$or = [
                { entityName: { $regex: search, $options: 'i' } },
                { userName: { $regex: search, $options: 'i' } },
                { 'after.nom': { $regex: search, $options: 'i' } },
                { 'after.name': { $regex: search, $options: 'i' } },
                { 'after.email': { $regex: search, $options: 'i' } },
            ];
        }

        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.auditLogModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
            this.auditLogModel.countDocuments(filter).exec(),
        ]);

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
}
