import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class AuditLog extends Document {
    @Prop({ required: true })
    entityName: string;

    @Prop({ required: true })
    action: string;

    @Prop({ type: String, default: 'Système' })
    userName: string;

    @Prop({ type: Object })
    before?: any;

    @Prop({ type: Object })
    after?: any;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
