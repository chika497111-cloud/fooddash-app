import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Order, OrderStatus, CartItem } from '../types';

interface OrderContextType {
  orders: Order[];
  createOrder: (
    items: CartItem[],
    total: number,
    deliveryFee: number,
    address: string
  ) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrder: (orderId: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  const createOrder = useCallback(
    (items: CartItem[], total: number, deliveryFee: number, address: string): string => {
      const orderId = `order_${Date.now()}`;
      const newOrder: Order = {
        id: orderId,
        items,
        total,
        deliveryFee,
        address,
        status: 'pending',
        createdAt: new Date().toISOString(),
        restaurantName: items.length > 0 ? items[0].restaurantName : '',
      };
      setOrders((prev) => [newOrder, ...prev]);

      // Симуляция смены статусов
      setTimeout(() => {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: 'preparing' as OrderStatus } : o))
        );
      }, 5000);

      setTimeout(() => {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: 'delivering' as OrderStatus } : o))
        );
      }, 15000);

      setTimeout(() => {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: 'delivered' as OrderStatus } : o))
        );
      }, 30000);

      return orderId;
    },
    []
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }, []);

  const getOrder = useCallback(
    (orderId: string) => orders.find((o) => o.id === orderId),
    [orders]
  );

  return (
    <OrderContext.Provider value={{ orders, createOrder, updateOrderStatus, getOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders(): OrderContextType {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders должен использоваться внутри OrderProvider');
  }
  return context;
}
