import { Test, TestingModule } from '@nestjs/testing';
import { ProviderSchedulerService } from './provider-scheduler.service';
import { AmazonEbookProviderService } from '../../../core/integration/product/service/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from '../../../core/integration/product/service/steam-software-provider.service';
import { UdemyCourseProviderService } from '../../../core/integration/product/service/udemy-course-provider.service';
import { ProductRepository } from '../../../core/data/repository/product.repository';
import { AppLogger } from '../../../core/shared/logger/app.logger';

describe('ProviderSchedulerService', () => {
  let service: ProviderSchedulerService;
  let amazon: AmazonEbookProviderService;
  let steam: SteamSoftwareProviderService;
  let udemy: UdemyCourseProviderService;
  let productRepository: ProductRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProviderSchedulerService,
        {
          provide: AmazonEbookProviderService,
          useValue: { fetchProducts: jest.fn() },
        },
        {
          provide: SteamSoftwareProviderService,
          useValue: { fetchProducts: jest.fn() },
        },
        {
          provide: UdemyCourseProviderService,
          useValue: { fetchProducts: jest.fn() },
        },
        { provide: ProductRepository, useValue: { upsertProduct: jest.fn() } },
        { provide: AppLogger, useValue: { log: jest.fn(), error: jest.fn() } },
      ],
    }).compile();
    service = module.get<ProviderSchedulerService>(ProviderSchedulerService);
    amazon = module.get<AmazonEbookProviderService>(AmazonEbookProviderService);
    steam = module.get<SteamSoftwareProviderService>(
      SteamSoftwareProviderService,
    );
    udemy = module.get<UdemyCourseProviderService>(UdemyCourseProviderService);
    productRepository = module.get<ProductRepository>(ProductRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should poll all providers and save products', async () => {
    (amazon.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'AmazonBook' },
    ]);
    (steam.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'SteamSoftware' },
    ]);
    (udemy.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'UdemyCourse' },
    ]);

    (productRepository.upsertProduct as jest.Mock).mockResolvedValue({});
    const spy = jest.spyOn(service as any, 'saveProductsToDatabase');
    await service.pollAllProviders();

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(amazon.fetchProducts).toHaveBeenCalled();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(steam.fetchProducts).toHaveBeenCalled();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(udemy.fetchProducts).toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
  });

  it('should skip provider if error occurs', async () => {
    (amazon.fetchProducts as jest.Mock).mockRejectedValue('Amazon error');
    (steam.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'SteamSoftware' },
    ]);
    (udemy.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'UdemyCourse' },
    ]);
    (productRepository.upsertProduct as jest.Mock).mockResolvedValue({});
    const spy = jest.spyOn(service as any, 'saveProductsToDatabase');
    await service.pollAllProviders();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(amazon.fetchProducts).toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
  });

  it('should call upsertProduct for each product', async () => {
    (amazon.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'AmazonBook' },
    ]);
    (steam.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'SteamSoftware' },
    ]);
    (udemy.fetchProducts as jest.Mock).mockResolvedValue([
      { name: 'UdemyCourse' },
    ]);
    (productRepository.upsertProduct as jest.Mock).mockResolvedValue({});
    await service.pollAllProviders();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(productRepository.upsertProduct).toHaveBeenCalledTimes(3);
  });
});
