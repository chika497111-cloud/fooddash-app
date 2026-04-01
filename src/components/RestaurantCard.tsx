import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Restaurant } from '../types';

interface Props {
  restaurant: Restaurant;
  onPress: () => void;
  variant?: 'horizontal' | 'vertical';
}

export default function RestaurantCard({ restaurant, onPress, variant = 'vertical' }: Props) {
  if (variant === 'horizontal') {
    return (
      <TouchableOpacity style={styles.horizontalCard} onPress={onPress} activeOpacity={0.8}>
        <View style={[styles.horizontalImage, { backgroundColor: restaurant.imageColor }]}>
          <Text style={styles.imageEmoji}>🍽️</Text>
        </View>
        <View style={styles.horizontalInfo}>
          <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.meta}>{restaurant.deliveryTime}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.image, { backgroundColor: restaurant.imageColor }]}>
        <Text style={styles.imageEmojiLarge}>🍽️</Text>
        <View style={styles.deliveryBadge}>
          <Text style={styles.deliveryText}>{restaurant.deliveryTime}</Text>
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
        <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.meta}>от {restaurant.minOrder} ₽</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.meta}>Доставка {restaurant.deliveryFee} ₽</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  image: {
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageEmojiLarge: {
    fontSize: 48,
  },
  deliveryBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  deliveryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  info: {
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  dot: {
    fontSize: 13,
    color: '#CCC',
    marginHorizontal: 6,
  },
  meta: {
    fontSize: 13,
    color: '#666',
  },
  horizontalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginRight: 14,
    width: 200,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  horizontalImage: {
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageEmoji: {
    fontSize: 36,
  },
  horizontalInfo: {
    padding: 10,
  },
});
