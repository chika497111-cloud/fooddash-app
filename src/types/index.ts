export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  category: string;
  imageColor: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  deliveryFee: number;
  imageColor: string;
  dishes: Dish[];
}

export interface CartItem {
  dish: Dish;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'delivering' | 'delivered';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  address: string;
  status: OrderStatus;
  createdAt: string;
  restaurantName: string;
}

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: undefined;
  Restaurant: { restaurantId: string };
  Dish: { dish: Dish; restaurantId: string; restaurantName: string };
  Checkout: undefined;
  Tracking: { orderId: string };
};

export type BottomTabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Orders: undefined;
  Profile: undefined;
};
