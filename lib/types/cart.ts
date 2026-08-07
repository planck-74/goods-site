import { Product } from './product';

export interface CartProductData {
  productId: string;
  name: string;
  imageUrl: string;
  price: number;
  offerPrice: number;
  isOnSale: boolean;
  maxOrderQuantityForOffer: number;
  minOrderQuantity?: number;
}

export interface CartItem {
  productId: string;
  supplierId: string;
  storeId: string;
  quantity: number;
  productData: CartProductData;
  addedAt: string; // ISO string for serialized state
  lastUpdated: string; // ISO string for serialized state
}

export interface SupplierCart {
  supplierId: string;
  storeId: string;
  items: CartItem[];
  lastModified: string;
}
