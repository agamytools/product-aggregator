import { Controller, Get } from '@nestjs/common';
import { ProductService } from '../service/product.service';

@Controller('/api/v1/products')
export class ProductControllerV1 {
  constructor(private readonly productService: ProductService) {}

  @Get('')
  getProducts() {
    return [
      {
        id: 1,
        name: 'Product 1',
        price: 100,
      },
      {
        id: 2,
        name: 'Product 2',
        price: 200,
      },
    ];
  }
}
