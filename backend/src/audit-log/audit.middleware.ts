import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { auditStorage } from './audit-context';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    const userName = req.headers['x-user-name'] as string || 'Système';
    auditStorage.run({ userName }, () => next());
  }
}
