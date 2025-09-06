import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Order, CartItem } from '../types';

interface AddOrderData {
  items: CartItem[];
  total: number;
  appliedCoupon?: {
    code: string;
    discount: number;
  } | null;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (orderData: AddOrderData) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

const BNC_ORDERS_KEY = 'bnc-orders';

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const item = window.localStorage.getItem(BNC_ORDERS_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BNC_ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error(error);
    }
  }, [orders]);

  const addOrder = (orderData: AddOrderData) => {
    const newOrder: Order = {
      ...orderData,
      id: `bnc-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'Pendente',
      appliedCoupon: orderData.appliedCoupon || undefined,
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const value = {
    orders,
    addOrder,
    updateOrderStatus,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};