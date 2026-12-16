'use client';

import { useCart } from '@/components/providers/CartProvider';
import { ShoppingBag } from 'lucide-react';

export function CartIcon() {
  const { itemCount, openCart, isLoading } = useCart();

  return (
    <button
      onClick={openCart}
      disabled={isLoading}
      className="relative p-2 text-zinc-200 hover:text-rose-500 transition-colors disabled:opacity-50"
      aria-label={`Abrir carrito de compras${itemCount > 0 ? ` (${itemCount} ${itemCount === 1 ? 'producto' : 'productos'})` : ''}`}
    >
      <ShoppingBag className="h-6 w-6" aria-hidden="true" />
      {itemCount > 0 && (
        <span
          className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
          aria-label={`${itemCount} ${itemCount === 1 ? 'producto' : 'productos'} en el carrito`}
        >
          {itemCount > 9 ? '9+' : itemCount}
        </span>
      )}
    </button>
  );
}
