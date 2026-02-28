import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from './product.service';
import { ProductRepository } from '../../../core/data/repository/product.repository';
import { GetProductsQueryDto } from '../dto/request/get-products-query.dto';
import { GetProductQueryDto } from '../dto/request/get-product-query.dto';
import { GetChangedProductsWithinFrameQueryDto } from '../dto/request/get-changed-products-within-frame-query.dto';

describe('ProductService', () => {
  let service: ProductService;
  let repository: ProductRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        {
          provide: ProductRepository,
          useValue: {
            getProducts: jest.fn(),
            getProductById: jest.fn(),
            getChangedProducts: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
    repository = module.get<ProductRepository>(ProductRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should get products', async () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const query: GetProductsQueryDto = { name: 'test' } as any;
    const expected = {
      records: [{ id: '1', name: 'test' }],
      meta: { total: 1, nextCursor: null },
    };
    (repository.getProducts as jest.Mock).mockResolvedValue(expected);
    const result = await service.getProducts(query);
    expect(result).toEqual(expected);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(repository.getProducts).toHaveBeenCalledWith(query);
  });

  it('should get product by id', async () => {
    const productId = '1';
    const query: GetProductQueryDto = { includePriceHistory: true };
    const product = {
      id: '1',
      name: 'test',
      description: 'desc',
      price: 10,
      currency: 'USD',
      availability: true,
      lastUpdated: new Date(),
      priceHistory: [
        {
          id: 'ph1',
          productId: '1',
          oldPrice: 9,
          newPrice: 10,
          changedAt: new Date(),
        },
      ],
    };
    (repository.getProductById as jest.Mock).mockResolvedValue(product);
    const result = await service.getProductById(productId, query);
    expect(result).toMatchObject({
      id: '1',
      name: 'test',
      priceHistory: [{ id: 'ph1', productId: '1', oldPrice: 9, newPrice: 10 }],
    });
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(repository.getProductById).toHaveBeenCalledWith(productId, true);
  });

  it('should return null if product not found', async () => {
    (repository.getProductById as jest.Mock).mockResolvedValue(null);
    const result = await service.getProductById('notfound', {
      includePriceHistory: false,
    });
    expect(result).toBeNull();
  });

  it('should get changed products', () => {
    const query: GetChangedProductsWithinFrameQueryDto = {
      from: '2024-01-01',
      to: '2024-02-01',
    };
    const expected = [{ id: '1', name: 'test' }];
    (repository.getChangedProducts as jest.Mock).mockResolvedValue(expected);
    const result = service.getChangedProducts(query);
    expect(result).toEqual(expected);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(repository.getChangedProducts).toHaveBeenCalledWith(query);
  });
});
