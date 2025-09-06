
import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import type { Product, CartItem, Coupon } from '../types';
import { useCoupons } from './CouponContext';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  addMultipleToCart: (products: Product[]) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  finalTotal: number;
  applyCoupon: (couponCode: string) => Promise<boolean>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const item = window.localStorage.getItem('bnc-cart');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  const { validateCoupon } = useCoupons();
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    try {
      const item = window.localStorage.getItem('bnc-coupon');
      return item ? JSON.parse(item) : null;
    } catch (error) {
      return null;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('bnc-cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error(error);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        window.localStorage.setItem('bnc-coupon', JSON.stringify(appliedCoupon));
      } else {
        window.localStorage.removeItem('bnc-coupon');
      }
    } catch (error) {
      console.error(error);
    }
  }, [appliedCoupon]);


  const addToCart = (product: Product, quantityToAdd: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantityToAdd } : item
        );
      }
      return [...prevItems, { ...product, quantity: quantityToAdd }];
    });
  };

  const addMultipleToCart = (products: Product[]) => {
    setCartItems(prevItems => {
      const newItems = [...prevItems];
      products.forEach(product => {
        const existingItem = newItems.find(item => item.id === product.id);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          newItems.push({ ...product, quantity: 1 });
        }
      });
      return newItems;
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return cartTotal * (appliedCoupon.discountPercent / 100);
  }, [cartTotal, appliedCoupon]);

  const finalTotal = useMemo(() => {
    return cartTotal - discountAmount;
  }, [cartTotal, discountAmount]);

  const applyCoupon = async (couponCode: string): Promise<boolean> => {
    const coupon = validateCoupon(couponCode);
    if (coupon) {
      setAppliedCoupon(coupon);
      return true;
    } else {
      setAppliedCoupon(null);
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const value = {
    cartItems,
    addToCart,
    addMultipleToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
    appliedCoupon,
    discountAmount,
    finalTotal,
    applyCoupon,
    removeCoupon,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};