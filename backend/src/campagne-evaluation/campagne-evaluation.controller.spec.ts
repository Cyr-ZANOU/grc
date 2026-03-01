import { Test, TestingModule } from '@nestjs/testing';
import { CampagneEvaluationController } from './campagne-evaluation.controller';

describe('CampagneEvaluationController', () => {
  let controller: CampagneEvaluationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CampagneEvaluationController],
    }).compile();

    controller = module.get<CampagneEvaluationController>(CampagneEvaluationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
