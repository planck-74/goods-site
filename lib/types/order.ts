export interface OrderedProduct {
  productId: string;
  name: string;
  imageUrl: string;
  price: number;
  offerPrice: number;
  isOnSale: boolean;
  quantity: number;
}

export interface Order {
  id?: string; // Firestore document ID
  clientId: string;
  itemCount: number;
  total: number;
  totalWithOffer: number;
  date: string; // ISO string
  state: string; // "pending", "accepted", "delivered", "cancelled", etc.
  orderCode: number;
  supplierId: string;
  supplierName: string;
  storeId: string;
  clientName?: string;
  businessName?: string;
  products: OrderedProduct[];
  note?: string;
  supplierResponse?: string;
  supplierResponseAt?: string;
}
