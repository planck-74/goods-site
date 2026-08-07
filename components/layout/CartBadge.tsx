'use client';

import React, { useEffect, useState } from 'react';
import { useCart } from '../../lib/context/CartContext';

export function CartBadge() {
  const { itemCount } = useCart();
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (itemCount === 0) return;
    setShouldAnimate(true);
    const timer = setTimeout(() => setShouldAnimate(false), 300);
    return () => clearTimeout(timer);
  }, [itemCount]);

  if (itemCount === 0) return null;

  return (
    <span
      className={`absolute -top-1.5 -right-1.5 bg-brand-lime text-black text-2xs font-extrabold w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-md font-mono transition-transform duration-200 ${
        shouldAnimate ? 'scale-120 rotate-12' : ''
      }`}
    >
      {itemCount}
    </span>
  );
}

export default CartBadge;
