export interface PriceHistoryModel {
  id: string;
  productId: string;
  oldPrice: number;
  newPrice: number;
  changedAt: Date;
}
