import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Dish } from '../types';

interface Props {
  dish: Dish;
  onPress: () => void;
  onAddToCart?: () => void;
}

export default function DishCard({ dish, onPress, onAddToCart }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.content}>
        <View style={styles.textBlock}>
          <Text style={styles.name} numberOfLines={1}>{dish.name}</Text>
          <Text style={styles.description} numberOfLines={2}>{dish.description}</Text>
          <View style={styles.bottomRow}>
            <Text style={styles.price}>{dish.price} ₽</Text>
            <Text style={styles.weight}>{dish.weight}</Text>
          </View>
        </View>
        <View style={styles.imageWrapper}>
          <View style={[styles.image, { backgroundColor: dish.imageColor }]}>
            <Text style={styles.emoji}>🍴</Text>
          </View>
          {onAddToCart && (
            <TouchableOpacity style={styles.addButton} onPress={onAddToCart} activeOpacity={0.7}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textBlock: {
    flex: 1,
    marginRight: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#888',
    lineHeight: 18,
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF5722',
    marginRight: 10,
  },
  weight: {
    fontSize: 13,
    color: '#AAA',
  },
  imageWrapper: {
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  addButton: {
    position: 'absolute',
    bottom: -8,
    backgroundColor: '#FF5722',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#FF5722',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginTop: -1,
  },
});
