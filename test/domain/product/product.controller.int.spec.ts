import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { ProductService } from '../../../src/domain/product/service/product.service';
import { ProductRepository } from '../../../src/core/data/repository/product.repository';
import { ProductController } from '../../../src/domain/product/controller/product.controller';

describe('ProductControllerV1 (integration)', () => {
  let app: INestApplication;
  let repository: ProductRepository;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [ProductController],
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

    app = moduleFixture.createNestApplication();
    await app.init();
    repository = moduleFixture.get<ProductRepository>(ProductRepository);
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/products should return products', async () => {
    const products = [{ id: '1', name: 'Test Product' }];
    (repository.getProducts as jest.Mock).mockResolvedValue({
      records: products,
      meta: { total: 1, nextCursor: null },
    });
    await request(app.getHttpServer())
      .get('/api/v1/products')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.records).toEqual(products);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.meta.total).toBe(1);
      });
  });

  it('GET /api/v1/products/:productId should return product by id', async () => {
    const product = { id: '1', name: 'Test Product', priceHistory: [] };
    (repository.getProductById as jest.Mock).mockResolvedValue(product);
    await request(app.getHttpServer())
      .get('/api/v1/products/1')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.id).toBe('1');
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.name).toBe('Test Product');
      });
  });

  it('GET /api/v1/products/:productId should return 404 if not found', async () => {
    (repository.getProductById as jest.Mock).mockResolvedValue(null);
    await request(app.getHttpServer()).get('/api/v1/products/999').expect(404);
  });

  it('GET /api/v1/products/changes/within-timeframe should return changed products', async () => {
    const changed = [{ id: '1', name: 'Changed Product' }];
    (repository.getChangedProducts as jest.Mock).mockResolvedValue(changed);
    await request(app.getHttpServer())
      .get(
        '/api/v1/products/changes/within-timeframe?from=2024-01-01&to=2024-02-01',
      )
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual(changed);
      });
  });

  it('GET /api/v1/products with filters should return filtered products', async () => {
    const products = [
      { id: '2', name: 'Filtered Product', provider: 'amazon' },
    ];
    (repository.getProducts as jest.Mock).mockResolvedValue({
      records: products,
      meta: { total: 1, nextCursor: null },
    });
    await request(app.getHttpServer())
      .get('/api/v1/products?provider=amazon&name=Filtered')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.records).toEqual(products);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.meta.total).toBe(1);
      });
  });

  it('GET /api/v1/products with pagination should return paginated products', async () => {
    const products = [{ id: '3', name: 'Paginated Product' }];
    (repository.getProducts as jest.Mock).mockResolvedValue({
      records: products,
      meta: { total: 10, nextCursor: '3' },
    });
    await request(app.getHttpServer())
      .get('/api/v1/products?page=2&limit=1')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.records).toEqual(products);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.meta.nextCursor).toBe('3');
      });
  });

  it('GET /api/v1/products/:productId with price history should return product with history', async () => {
    const product = {
      id: '1',
      name: 'Test Product',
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
    await request(app.getHttpServer())
      .get('/api/v1/products/1?includePriceHistory=true')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.id).toBe('1');
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.priceHistory.length).toBe(1);
      });
  });

  it('GET /api/v1/products should return empty array if no products', async () => {
    (repository.getProducts as jest.Mock).mockResolvedValue({
      records: [],
      meta: { total: 0, nextCursor: null },
    });
    await request(app.getHttpServer())
      .get('/api/v1/products')
      .expect(200)
      .expect((res) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.records).toEqual([]);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        expect(res.body.meta.total).toBe(0);
      });
  });

  it('GET /api/v1/products/:productId with invalid id should return 404', async () => {
    (repository.getProductById as jest.Mock).mockResolvedValue(null);
    await request(app.getHttpServer())
      .get('/api/v1/products/invalid-id')
      .expect(404);
  });
});
