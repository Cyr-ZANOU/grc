import { Test, TestingModule } from '@nestjs/testing';
import { CampagneEvaluationService } from './campagne-evaluation.service';

describe('CampagneEvaluationService', () => {
  let service: CampagneEvaluationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CampagneEvaluationService],
    }).compile();

    service = module.get<CampagneEvaluationService>(CampagneEvaluationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
