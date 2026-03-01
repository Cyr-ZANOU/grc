import { Module } from '@nestjs/common';
import { VerificationIdentiteController } from './verification-identite.controller';
import { VerificationIdentiteService } from './verification-identite.service';

@Module({
  controllers: [VerificationIdentiteController],
  providers: [VerificationIdentiteService]
})
export class VerificationIdentiteModule {}
