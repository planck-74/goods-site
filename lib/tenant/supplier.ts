import { cache } from 'react';
import { adminDb } from '../firebase/admin';
import { SUPPLIER_ID } from './constants';
import { Supplier } from '../types/supplier';

export const getSupplier = cache(async (): Promise<Supplier> => {
  try {
    const docRef = adminDb.collection('suppliers').doc(SUPPLIER_ID);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      console.warn(`Supplier with ID ${SUPPLIER_ID} not found in Firestore. Using local fallback.`);
      return getFallbackSupplier();
    }

    const data = docSnap.data()!;
    
    // Map coverage areas from Firestore objects to city names
    const mappedCoverageAreas = Array.isArray(data.coverageAreas)
      ? data.coverageAreas
          .map((area: any) => {
            if (typeof area === 'object' && area !== null) {
              return area.city || area.government || '';
            }
            return String(area);
          })
          .filter(Boolean)
      : [];

    return {
      id: docSnap.id,
      businessName: data.businessName || '',
      storeId: data.storeId || '',
      imageUrl: data.imageUrl || '',
      phoneNumber: data.phoneNumber || '',
      government: data.government || '',
      town: data.town || '',
      geoLocation: data.geoLocation
        ? {
            latitude: data.geoLocation.latitude,
            longitude: data.geoLocation.longitude,
          }
        : undefined,
      orderMinimum: Number(data.orderMinimum) || 0,
      minOrderProducts: Number(data.minOrderProducts) || Number(data['minOrderProducts ']) || 0,
      coverageAreas: mappedCoverageAreas,
      category: data.category || '',
    };
  } catch (error) {
    console.error('Error fetching supplier tenant:', error);
    return getFallbackSupplier();
  }
});

function getFallbackSupplier(): Supplier {
  return {
    id: SUPPLIER_ID,
    businessName: 'شركة بضائع التجارية',
    storeId: 'demo-store-id',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400',
    phoneNumber: '01116475757',
    government: 'القاهرة',
    town: 'وسط البلد',
    orderMinimum: 500,
    minOrderProducts: 3,
    coverageAreas: ['القاهرة الكبرى', 'الجيزة', 'القليوبية', 'حلوان'],
    category: 'مواد غذائية ومواد تموينية',
  };
}
