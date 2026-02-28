import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ProductService } from '../service/product.service';
import { GetProductsQueryDto } from '../dto/request/get-products-query.dto';
import { GetProductQueryDto } from '../dto/request/get-product-query.dto';
import { GetChangedProductsWithinFrameQueryDto } from '../dto/request/get-changed-products-within-frame-query.dto';

@ApiTags('products')
@Controller('/api/v1/products')
export class ProductControllerV1 {
  constructor(private readonly productService: ProductService) {}

  @ApiOperation({ summary: 'Get a list of aggregated products' })
  @ApiResponse({ status: 200, description: 'List of products' })
  @Get('')
  getProducts(@Query() getProductsQueryDto: GetProductsQueryDto) {
    return this.productService.getProducts(getProductsQueryDto);
  }

  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'productId', type: String, description: 'Product ID' })
  @ApiResponse({ status: 200, description: 'Product details' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @Get('/:productId')
  getProduct(
    @Param('productId') productId: string,
    @Query() getProductQueryDto: GetProductQueryDto,
  ) {
    return this.productService.getProductById(productId, getProductQueryDto);
  }

  @ApiOperation({ summary: 'Get products changed within a timeframe' })
  @ApiResponse({ status: 200, description: 'Changed products' })
  @Get('/changes/within-timeframe')
  getChangedProducts(
    @Query()
    getChangedProductsWithinFrameQueryDto: GetChangedProductsWithinFrameQueryDto,
  ) {
    return this.productService.getChangedProducts(
      getChangedProductsWithinFrameQueryDto,
    );
  }
}
