export interface Product {
  productId: string;
  name: string;
  description: string;
  barcode: string;
  classification: string; // The category name
  price: number; // in EGP
  isOnSale: boolean;
  offerPrice: number;
  availability: boolean;
  maxOrderQuantityForOffer: number;
  salesCount: number;
  imageUrl: string;
  additionalData?: Record<string, any>;
}
