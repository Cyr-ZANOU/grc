import { AsyncLocalStorage } from 'async_hooks';

export interface AuditContext {
  userName?: string;
}

export const auditStorage = new AsyncLocalStorage<AuditContext>();
