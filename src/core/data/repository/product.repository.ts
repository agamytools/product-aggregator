import { Injectable } from '@nestjs/common';
import { ProductModel } from '../model/product.model';
import { PriceHistoryModel } from '../model/price-history.model';
import { PrismaService } from '../db/prisma.service';
import { GetProductsQueryDto } from '../../../domain/product/dto/request/get-products-query.dto';
import { ProductsResponseDto } from '../../../domain/product/dto/response/get-products-response.dto';
import { GetChangedProductsWithinFrameQueryDto } from '../../../domain/product/dto/request/get-changed-products-within-frame-query.dto';

@Injectable()
export class ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async upsertProduct(
    product: Partial<ProductModel> & { externalId: string; provider: string },
  ): Promise<ProductModel> {
    return this.prisma.product.upsert({
      where: {
        externalId_provider: {
          externalId: product.externalId,
          provider: product.provider,
        },
      },
      update: {
        ...product,
        updatedAt: new Date(),
      },
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      create: {
        ...product,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    }) as unknown as ProductModel;
  }

  async logPriceHistory(
    productId: string,
    oldPrice: number,
    newPrice: number,
  ): Promise<PriceHistoryModel> {
    return this.prisma.priceHistory.create({
      data: {
        productId,
        oldPrice,
        newPrice,
        changedAt: new Date(),
      },
    }) as unknown as PriceHistoryModel;
  }

  async markStaleProducts(staleThreshold: number): Promise<number> {
    const thresholdDate = new Date(Date.now() - staleThreshold);
    const { count } = await this.prisma.product.updateMany({
      where: {
        lastUpdated: { lt: thresholdDate },
        isStale: false,
      },
      data: { isStale: true },
    });
    return count;
  }

  async getProducts(getProductsQueryDto: GetProductsQueryDto) {
    const productsResponseDto: ProductsResponseDto = {
      records: [],
      meta: {
        total: 0,
        nextCursor: null,
      },
    };

    // Build shared 'where' clause for filtering
    const where: Record<string, any> = {};
    if (getProductsQueryDto.cursor) {
      where.id = { gt: getProductsQueryDto.cursor };
    }
    if (getProductsQueryDto.provider) {
      where.provider = getProductsQueryDto.provider;
    }
    if (getProductsQueryDto.name) {
      where.name = { contains: getProductsQueryDto.name, mode: 'insensitive' };
    }
    if (getProductsQueryDto.minPrice !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      where.price = { ...where.price, gte: getProductsQueryDto.minPrice };
    }
    if (getProductsQueryDto.maxPrice !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      where.price = { ...where.price, lte: getProductsQueryDto.maxPrice };
    }
    if (getProductsQueryDto.availability !== undefined) {
      where.availability = getProductsQueryDto.availability;
    }

    // if page provided , calculate offset
    if (getProductsQueryDto.page) {
      // page pagination
      const offset =
        (getProductsQueryDto.page - 1) * (getProductsQueryDto.limit || 2);
      const products = (await this.prisma.product.findMany({
        skip: offset,
        take: getProductsQueryDto.limit || 2,
        where,
        orderBy: { createdAt: 'asc' },
      })) as unknown as ProductModel[];
      productsResponseDto.records = products.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        currency: p.currency,
        availability: p.availability,
        provider: p.provider,
        lastUpdated: p.lastUpdated,
      }));
      if (getProductsQueryDto.page == 1) {
        // just count for first page to avoid performance issues on large datasets
        productsResponseDto.meta.total = await this.prisma.product.count({
          where,
        });
      }
      return productsResponseDto;
    } else {
      // cursor pagination
      const products = (await this.prisma.product.findMany({
        take: getProductsQueryDto.limit || 2,
        where,
        orderBy: { createdAt: 'asc' },
      })) as unknown as ProductModel[];
      productsResponseDto.records = products.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        currency: p.currency,
        availability: p.availability,
        provider: p.provider,
        lastUpdated: p.lastUpdated,
      }));
      if (products.length > 0) {
        productsResponseDto.meta.nextCursor = products[products.length - 1].id;
      }
      return productsResponseDto;
    }
  }

  async getProductById(
    productId: string,
    includePriceHistory = false,
  ): Promise<(ProductModel & { priceHistory?: PriceHistoryModel[] }) | null> {
    // get product with optional price history
    return (await this.prisma.product.findUnique({
      where: { id: productId },
      include: includePriceHistory ? { priceHistory: true } : undefined,
    })) as unknown as
      | (ProductModel & { priceHistory?: PriceHistoryModel[] })
      | null;
  }

  getChangedProducts(
    getChangedProductsWithinFrameQueryDto: GetChangedProductsWithinFrameQueryDto,
  ) {
    const { from, to } = getChangedProductsWithinFrameQueryDto;
    return this.prisma.product.findMany({
      where: {
        lastUpdated: {
          gte: from,
          lte: to,
        },
      },
      orderBy: { updatedAt: 'asc' },
    }) as unknown as ProductModel[];
  }
}
