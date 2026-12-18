import { Test, TestingModule } from '@nestjs/testing';
import { VillageCityService } from './villagecity.service';

describe('VillageCityService', () => {
  let service: VillageCityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VillageCityService],
    }).compile();

    service = module.get<VillageCityService>(VillageCityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
