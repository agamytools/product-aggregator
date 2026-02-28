import { Nullable } from '../../../../core/type/app.type';

export interface PriceHistoryDto {
  id: string;
  productId: string;
  oldPrice: number;
  newPrice: number;
  changedAt: Date;
}

// id, name, description, price, currency, availability, lastUpdated
export interface ProductDto {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  availability: boolean;
  lastUpdated: Date;
  priceHistory?: PriceHistoryDto[];
}

export interface ProductsResponseDto {
  records: ProductDto[];
  meta: {
    total: number;
    nextCursor?: Nullable<string>;
  };
}
