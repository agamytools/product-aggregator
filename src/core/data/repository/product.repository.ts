import { Injectable } from '@nestjs/common';
import { ProductModel } from '../model/product.model';
import { PriceHistoryModel } from '../model/price-history.model';
import { PrismaService } from '../db/prisma.service';
import { GetProductsQueryDto } from '../../../domain/product/dto/request/get-products-query.dto';
import { ProductsResponseDto } from '../../../domain/product/dto/response/get-products-response.dto';
import { GetChangedProductsWithinFrameQueryDto } from '../../../domain/product/dto/request/get-changed-products-within-frame-query.dto';
import { UuidUtil } from '../../util/uuid.util';

@Injectable()
export class ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async upsertProduct(product: Partial<ProductModel>): Promise<ProductModel> {
    const createdProduct = (await this.prisma.product.upsert({
      where: {
        externalId_provider: {
          externalId: product.externalId ?? '',
          provider: product.provider ?? '',
        },
      },
      update: {
        ...product,
        updatedAt: new Date(),
      },
      create: {
        externalId: product.externalId ?? '',
        provider: product.provider ?? '',
        name: product.name ?? '',
        description: product.description ?? '',
        price: product.price ?? 0,
        currency: product.currency ?? '',
        availability: product.availability ?? false,
        lastUpdated: product.lastUpdated ?? new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    })) as unknown as ProductModel;

    // log price history for first time (new product)
    const isNew =
      createdProduct.createdAt.getTime() === createdProduct.updatedAt.getTime();
    const shouldLogPriceHistory =
      isNew || createdProduct.price !== product.price;
    const oldPrice = isNew ? 0 : createdProduct.price;
    const newPrice = product.price ?? createdProduct.price;
    if (shouldLogPriceHistory) {
      await this.logPriceHistory(createdProduct.id, oldPrice, newPrice);
    }
    return createdProduct;
  }

  async logPriceHistory(
    productId: string,
    oldPrice: number,
    newPrice: number,
  ): Promise<PriceHistoryModel> {
    return (await this.prisma.priceHistory.create({
      data: {
        id: UuidUtil.generateUuidV7(),
        productId,
        oldPrice,
        newPrice,
        changedAt: new Date(),
      },
    })) as unknown as PriceHistoryModel;
  }

  async getProducts(getProductsQueryDto: GetProductsQueryDto) {
    const productsResponseDto: ProductsResponseDto = {
      records: [],
      meta: {
        total: -1,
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
      orderBy: { lastUpdated: 'asc' },
    }) as unknown as ProductModel[];
  }
}
