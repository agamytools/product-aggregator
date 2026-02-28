import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../../core/data/repository/product.repository';
import { GetProductsQueryDto } from '../dto/request/get-products-query.dto';
import { GetProductQueryDto } from '../dto/request/get-product-query.dto';
import { ProductDto } from '../dto/response/get-products-response.dto';
import { GetChangedProductsWithinFrameQueryDto } from '../dto/request/get-changed-products-within-frame-query.dto';
@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async getProducts(getProductsQueryDto: GetProductsQueryDto) {
    return this.productRepository.getProducts(getProductsQueryDto);
  }

  async getProductById(
    productId: string,
    getProductQueryDto: GetProductQueryDto,
  ) {
    const product = await this.productRepository.getProductById(
      productId,
      getProductQueryDto.includePriceHistory,
    );
    if (!product) {
      return null;
    }
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      currency: product.currency,
      availability: product.availability,
      lastUpdated: product.lastUpdated,
      priceHistory: product.priceHistory?.map((ph) => ({
        id: ph.id,
        productId: ph.productId,
        oldPrice: ph.oldPrice,
        newPrice: ph.newPrice,
        changedAt: ph.changedAt,
      })),
    } as ProductDto;
  }

  getChangedProducts(
    getChangedProductsWithinFrameQueryDto: GetChangedProductsWithinFrameQueryDto,
  ) {
    return this.productRepository.getChangedProducts(
      getChangedProductsWithinFrameQueryDto,
    );
  }
}
