import { Nullable } from '../../../core/type/app.type';

// id, name, description, price, currency, availability, lastUpdated
export class ProductDto {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  availability: boolean;
  lastUpdated: Date;
}

export class ProductsResponseDto {
  records: ProductDto[];
  meta: {
    totalRecords: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    nextCursor: Nullable<string>;
  };
}
