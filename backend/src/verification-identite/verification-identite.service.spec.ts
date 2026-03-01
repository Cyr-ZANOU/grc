import { Test, TestingModule } from '@nestjs/testing';
import { VerificationIdentiteService } from './verification-identite.service';

describe('VerificationIdentiteService', () => {
  let service: VerificationIdentiteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VerificationIdentiteService],
    }).compile();

    service = module.get<VerificationIdentiteService>(VerificationIdentiteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
