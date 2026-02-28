export interface ExternalProductDto {
  provider: string; // amazon , steam, udemy
  externalId: string; // id from provider
  name: string;
  description: string;
  price: number;
  currency: string;
  availability: boolean;
  lastUpdated: Date;
}
