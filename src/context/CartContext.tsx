import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Dish } from '../types';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { dish: Dish; restaurantId: string; restaurantName: string } }
  | { type: 'REMOVE_ITEM'; payload: { dishId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { dishId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface CartContextType {
  items: CartItem[];
  addItem: (dish: Dish, restaurantId: string, restaurantName: string) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  restaurantName: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (item) => item.dish.id === action.payload.dish.id
      );
      if (existingIndex > -1) {
        const updated = [...state.items];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return { items: updated };
      }
      return {
        items: [
          ...state.items,
          {
            dish: action.payload.dish,
            restaurantId: action.payload.restaurantId,
            restaurantName: action.payload.restaurantName,
            quantity: 1,
          },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return {
        items: state.items.filter((item) => item.dish.id !== action.payload.dishId),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter((item) => item.dish.id !== action.payload.dishId),
        };
      }
      return {
        items: state.items.map((item) =>
          item.dish.id === action.payload.dishId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem = (dish: Dish, restaurantId: string, restaurantName: string) => {
    dispatch({ type: 'ADD_ITEM', payload: { dish, restaurantId, restaurantName } });
  };

  const removeItem = (dishId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { dishId } });
  };

  const updateQuantity = (dishId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { dishId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const deliveryFee = state.items.length > 0 ? 150 : 0;
  const total = subtotal + deliveryFee;
  const restaurantName = state.items.length > 0 ? state.items[0].restaurantName : null;

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        total,
        restaurantName,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
}
