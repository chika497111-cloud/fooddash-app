import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { restaurants } from '../data/mockData';
import { Restaurant, Dish } from '../types';
import DishCard from '../components/DishCard';
import { useCart } from '../context/CartContext';
import { toggleFavorite, getFavorites } from '../utils/storage';

interface Props {
  navigation: any;
  route: any;
}

export default function RestaurantScreen({ navigation, route }: Props) {
  const { restaurantId } = route.params;
  const restaurant = restaurants.find((r) => r.id === restaurantId) as Restaurant;
  const { addItem } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('');

  useEffect(() => {
    getFavorites().then((favs) => {
      setIsFavorite(favs.includes(restaurantId));
    });
  }, [restaurantId]);

  const dishCategories = [...new Set(restaurant.dishes.map((d) => d.category))];

  useEffect(() => {
    if (dishCategories.length > 0 && !activeCategory) {
      setActiveCategory(dishCategories[0]);
    }
  }, [dishCategories]);

  const handleToggleFavorite = async () => {
    await toggleFavorite(restaurantId);
    setIsFavorite(!isFavorite);
  };

  const groupedDishes: { [key: string]: Dish[] } = {};
  restaurant.dishes.forEach((dish) => {
    if (!groupedDishes[dish.category]) {
      groupedDishes[dish.category] = [];
    }
    groupedDishes[dish.category].push(dish);
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Шапка ресторана */}
      <View style={[styles.headerImage, { backgroundColor: restaurant.imageColor }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton} onPress={handleToggleFavorite}>
          <Text style={styles.favoriteText}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerEmoji}>🍽️</Text>
      </View>

      {/* Информация */}
      <View style={styles.info}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaEmoji}>⭐</Text>
            <Text style={styles.metaValue}>{restaurant.rating}</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaEmoji}>🕐</Text>
            <Text style={styles.metaValue}>{restaurant.deliveryTime}</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Text style={styles.metaEmoji}>🛵</Text>
            <Text style={styles.metaValue}>{restaurant.deliveryFee} ₽</Text>
          </View>
        </View>
        <Text style={styles.minOrder}>Минимальный заказ: {restaurant.minOrder} ₽</Text>
      </View>

      {/* Категории меню */}
      <FlatList
        data={dishCategories}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.menuTab, activeCategory === item && styles.menuTabActive]}
            onPress={() => setActiveCategory(item)}
          >
            <Text style={[styles.menuTabText, activeCategory === item && styles.menuTabTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.menuTabs}
      />

      {/* Блюда */}
      {Object.entries(groupedDishes).map(([category, dishes]) => (
        <View key={category} style={styles.categorySection}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {dishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onPress={() =>
                navigation.navigate('Dish', {
                  dish,
                  restaurantId: restaurant.id,
                  restaurantName: restaurant.name,
                })
              }
              onAddToCart={() => addItem(dish, restaurant.id, restaurant.name)}
            />
          ))}
        </View>
      ))}

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4EF',
  },
  headerImage: {
    height: 220,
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
  favoriteButton: {
    position: 'absolute',
    top: 54,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteText: {
    fontSize: 20,
  },
  headerEmoji: {
    fontSize: 64,
  },
  info: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4EF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaEmoji: {
    fontSize: 16,
    marginRight: 6,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  metaDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E8D8D0',
  },
  minOrder: {
    fontSize: 13,
    color: '#AAA',
    textAlign: 'center',
  },
  menuTabs: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  menuTab: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F0E0D8',
  },
  menuTabActive: {
    backgroundColor: '#FF5722',
    borderColor: '#FF5722',
  },
  menuTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  menuTabTextActive: {
    color: '#FFFFFF',
  },
  categorySection: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  bottomSpacer: {
    height: 30,
  },
});
