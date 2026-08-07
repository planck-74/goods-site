export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface Supplier {
  id: string; // The supplier's phone number, e.g. "01116475757"
  businessName: string;
  storeId: string;
  imageUrl: string;
  phoneNumber: string;
  government: string;
  town: string;
  geoLocation?: GeoPoint;
  orderMinimum: number; // in EGP
  minOrderProducts?: number;
  coverageAreas: string[];
  category: string;
}
