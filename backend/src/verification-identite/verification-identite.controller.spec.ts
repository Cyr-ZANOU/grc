import { Test, TestingModule } from '@nestjs/testing';
import { VerificationIdentiteController } from './verification-identite.controller';

describe('VerificationIdentiteController', () => {
  let controller: VerificationIdentiteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VerificationIdentiteController],
    }).compile();

    controller = module.get<VerificationIdentiteController>(VerificationIdentiteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
