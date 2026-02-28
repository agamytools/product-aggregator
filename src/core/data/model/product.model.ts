export interface ProductModel {
  id: string;
  provider: string; // amazon , steam, udemy
  externalId: string; // id from provider
  name: string;
  description: string;
  price: number;
  currency: string;
  availability: boolean;
  lastUpdated: Date;
  createdAt: Date;
  updatedAt: Date;
  isStale: boolean;
}
