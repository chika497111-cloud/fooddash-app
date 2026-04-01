import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useCart } from '../context/CartContext';
import { Dish } from '../types';

interface Props {
  navigation: any;
  route: {
    params: {
      dish: Dish;
      restaurantId: string;
      restaurantName: string;
    };
  };
}

export default function DishScreen({ navigation, route }: Props) {
  const { dish, restaurantId, restaurantName } = route.params;
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(dish, restaurantId, restaurantName);
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Изображение */}
        <View style={[styles.imageContainer, { backgroundColor: dish.imageColor }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.imageEmoji}>🍴</Text>
        </View>

        {/* Контент */}
        <View style={styles.content}>
          <Text style={styles.name}>{dish.name}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.price}>{dish.price} ₽</Text>
            <View style={styles.weightBadge}>
              <Text style={styles.weight}>{dish.weight}</Text>
            </View>
          </View>

          <Text style={styles.descriptionTitle}>Описание</Text>
          <Text style={styles.description}>{dish.description}</Text>

          <Text style={styles.descriptionTitle}>Категория</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{dish.category}</Text>
          </View>

          <Text style={styles.descriptionTitle}>Ресторан</Text>
          <Text style={styles.restaurantName}>{restaurantName}</Text>
        </View>
      </ScrollView>

      {/* Нижняя панель */}
      <View style={styles.footer}>
        <View style={styles.quantityControls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart} activeOpacity={0.8}>
          <Text style={styles.addButtonText}>В корзину · {dish.price * quantity} ₽</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4EF',
  },
  imageContainer: {
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 54,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: 22,
    color: '#333',
  },
  imageEmoji: {
    fontSize: 80,
  },
  content: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    minHeight: 300,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FF5722',
    marginRight: 14,
  },
  weightBadge: {
    backgroundColor: '#FFF4EF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  weight: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  categoryBadge: {
    backgroundColor: '#FFF4EF',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 20,
  },
  categoryText: {
    fontSize: 14,
    color: '#FF5722',
    fontWeight: '600',
  },
  restaurantName: {
    fontSize: 15,
    color: '#666',
    marginBottom: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 36,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4EF',
    borderRadius: 14,
    paddingHorizontal: 4,
    paddingVertical: 4,
    marginRight: 14,
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF5722',
  },
  quantityValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginHorizontal: 14,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#FF5722',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
