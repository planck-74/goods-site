'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem } from '../types/cart';
import { auth, db } from '../firebase/client';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { SUPPLIER_ID } from '../tenant/constants';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  totalWithOffer: number;
  addToCart: (item: Omit<CartItem, 'supplierId' | 'addedAt' | 'lastUpdated'>) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sync auth state
  useEffect(() => {
    return auth.onAuthStateChanged(async (u) => {
      setUser(u);
      if (u) {
        try {
          const token = await u.getIdToken();
          document.cookie = `goods_session=${token}; path=/; max-age=31536000; SameSite=Lax`;
        } catch (e) {
          console.error('Error getting auth token:', e);
        }
      } else {
        document.cookie = 'goods_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
      }
    });
  }, []);

  // Sync cart from source of truth
  useEffect(() => {
    setIsLoading(true);
    if (!user) {
      // Anonymous client: Load from localStorage
      const local = localStorage.getItem(`cart_${SUPPLIER_ID}`);
      if (local) {
        try {
          setItems(JSON.parse(local));
        } catch (e) {
          console.error('Error parsing cart from localStorage:', e);
        }
      } else {
        setItems([]);
      }
      setIsLoading(false);
    } else {
      // Logged in client: Listen to Firestore collection
      const cartRef = collection(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items');
      const unsubscribe = onSnapshot(
        cartRef,
        (snapshot) => {
          const firestoreItems: CartItem[] = [];
          snapshot.forEach((doc) => {
            const data = doc.data();
            firestoreItems.push({
              productId: doc.id,
              supplierId: data.supplierId || SUPPLIER_ID,
              storeId: data.storeId || '',
              quantity: data.quantity || 1,
              productData: data.productData || {},
              addedAt: data.addedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
              lastUpdated: data.lastUpdated?.toDate?.()?.toISOString() || new Date().toISOString(),
            });
          });
          setItems(firestoreItems);
          setIsLoading(false);
        },
        (error) => {
          console.error('Firestore cart subscription error:', error);
          setIsLoading(false);
        }
      );

      // Async merge anonymous cart to Firestore upon login
      const mergeCart = async () => {
        const local = localStorage.getItem(`cart_${SUPPLIER_ID}`);
        if (local) {
          try {
            const localItems: CartItem[] = JSON.parse(local);
            for (const item of localItems) {
              const docRef = doc(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items', item.productId);
              await setDoc(docRef, {
                ...item,
                addedAt: new Date(item.addedAt),
                lastUpdated: new Date(item.lastUpdated),
              }, { merge: true });
            }
            // Clear localStorage after successful merge
            localStorage.removeItem(`cart_${SUPPLIER_ID}`);
          } catch (e) {
            console.error('Error merging local cart to firestore:', e);
          }
        }
      };
      mergeCart();

      return unsubscribe;
    }
  }, [user]);

  // Operations
  const addToCart = async (item: Omit<CartItem, 'supplierId' | 'addedAt' | 'lastUpdated'>) => {
    const now = new Date().toISOString();
    const fullItem: CartItem = {
      ...item,
      supplierId: SUPPLIER_ID,
      addedAt: now,
      lastUpdated: now,
    };

    const existing = items.find((i) => i.productId === item.productId);
    const targetQty = existing ? existing.quantity + item.quantity : item.quantity;

    if (existing) {
      await updateQuantity(item.productId, targetQty);
    } else {
      if (!user) {
        const updated = [...items, fullItem];
        setItems(updated);
        localStorage.setItem(`cart_${SUPPLIER_ID}`, JSON.stringify(updated));
      } else {
        const docRef = doc(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items', item.productId);
        await setDoc(docRef, {
          ...fullItem,
          addedAt: new Date(fullItem.addedAt),
          lastUpdated: new Date(fullItem.lastUpdated),
        });
      }
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!user) {
      const updated = items.filter((i) => i.productId !== productId);
      setItems(updated);
      localStorage.setItem(`cart_${SUPPLIER_ID}`, JSON.stringify(updated));
    } else {
      const docRef = doc(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items', productId);
      await deleteDoc(docRef);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }

    const item = items.find((i) => i.productId === productId);
    if (!item) return;

    const now = new Date().toISOString();
    const updatedItem = {
      ...item,
      quantity,
      lastUpdated: now,
    };

    if (!user) {
      const updated = items.map((i) => (i.productId === productId ? updatedItem : i));
      setItems(updated);
      localStorage.setItem(`cart_${SUPPLIER_ID}`, JSON.stringify(updated));
    } else {
      const docRef = doc(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items', productId);
      await setDoc(docRef, {
        quantity,
        lastUpdated: new Date(now),
      }, { merge: true });
    }
  };

  const clearCart = async () => {
    if (!user) {
      setItems([]);
      localStorage.removeItem(`cart_${SUPPLIER_ID}`);
    } else {
      // Clear all items in subcollection
      for (const item of items) {
        const docRef = doc(db, 'clients', user.uid, 'cart', SUPPLIER_ID, 'items', item.productId);
        await deleteDoc(docRef);
      }
    }
  };

  // Calculations
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce((sum, item) => {
    const price = item.productData.price || 0;
    return sum + price * item.quantity;
  }, 0);

  const totalWithOffer = items.reduce((sum, item) => {
    const price = item.productData.price || 0;
    const offerPrice = item.productData.offerPrice || price;
    const isOnSale = item.productData.isOnSale || false;
    const maxQty = item.productData.maxOrderQuantityForOffer || item.quantity;

    if (!isOnSale) return sum + price * item.quantity;

    if (item.quantity <= maxQty) {
      return sum + offerPrice * item.quantity;
    } else {
      return sum + (offerPrice * maxQty) + (price * (item.quantity - maxQty));
    }
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        totalPrice,
        totalWithOffer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
