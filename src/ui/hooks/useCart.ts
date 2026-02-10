
import { useState, useCallback, useMemo } from 'react';

import { Cart, type Product } from '../../core/domain/entities';

export const useCart = () => {
  const [cart, setCart] = useState(new Cart());

  const addToCart = useCallback((product: Product) => {
    setCart(prev => prev.addItem(product));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.updateQuantity(id, delta));
  }, []);

  const clearCart = useCallback(() => {
    setCart(new Cart());
  }, []);

  const items = useMemo(() => cart.getItems(), [cart]);
  const totalAmount = useMemo(() => cart.totalAmount, [cart]);
  const itemsCount = useMemo(() => cart.itemsCount, [cart]);

  return {
    cart,
    items,
    totalAmount,
    itemsCount,
    addToCart,
    updateQuantity,
    clearCart,
  };
};
