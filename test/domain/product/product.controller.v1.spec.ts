import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from '../../../src/domain/product/service/product.service';
import { ProductControllerV1 } from '../../../src/domain/product/controller/product.controller.v1';

describe('ProductControllerV1', () => {
  let controller: ProductControllerV1;
  let service: ProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductControllerV1],
      providers: [ProductService],
    }).compile();

    controller = module.get<ProductControllerV1>(ProductControllerV1);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    service = module.get<ProductService>(ProductService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return an array (empty for now)', () => {
    expect(controller.getProducts()).toEqual([]);
  });
});
