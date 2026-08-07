import { GeoPoint } from './supplier';

export interface ClientProfile {
  uid: string;
  clientName: string;
  businessName: string;
  category: string;
  imageUrl: string;
  phoneNumber: string;
  secondPhoneNumber: string;
  geoLocation?: GeoPoint;
  government: string;
  town: string;
  area?: string;
  addressTyped?: string;
  dateCreated: string; // ISO string
}
