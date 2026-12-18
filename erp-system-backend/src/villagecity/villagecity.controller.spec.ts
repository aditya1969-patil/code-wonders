import { Test, TestingModule } from '@nestjs/testing';
import { VillageCityController } from './villagecity.controller';

describe('VillageCityController', () => {
  let controller: VillageCityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VillageCityController],
    }).compile();

    controller = module.get<VillageCityController>(VillageCityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
