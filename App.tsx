import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from './src/context/CartContext';
import { OrderProvider } from './src/context/OrderContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </OrderProvider>
    </CartProvider>
  );
}
