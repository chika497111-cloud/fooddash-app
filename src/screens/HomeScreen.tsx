import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { categories, restaurants } from '../data/mockData';
import CategoryChip from '../components/CategoryChip';
import RestaurantCard from '../components/RestaurantCard';

interface Props {
  navigation: any;
}

export default function HomeScreen({ navigation }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredRestaurants = selectedCategory
    ? restaurants.filter((r) =>
        r.dishes.some((d) => {
          const cat = categories.find((c) => c.id === selectedCategory);
          return cat && r.cuisine.toLowerCase().includes(cat.name.toLowerCase());
        })
      )
    : restaurants;

  const popularRestaurants = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Шапка */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Добрый день! 👋</Text>
          <Text style={styles.subtitle}>Что будем заказывать?</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <Text style={styles.avatarText}>АК</Text>
        </TouchableOpacity>
      </View>

      {/* Поиск */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Найти ресторан или блюдо..."
          placeholderTextColor="#BBB"
        />
      </View>

      {/* Баннер */}
      <TouchableOpacity style={styles.banner} activeOpacity={0.9}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>Скидка 20%</Text>
          <Text style={styles.bannerSubtitle}>на первый заказ</Text>
          <View style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>FOOD20</Text>
          </View>
        </View>
        <Text style={styles.bannerEmoji}>🎉</Text>
      </TouchableOpacity>

      {/* Категории */}
      <Text style={styles.sectionTitle}>Категории</Text>
      <FlatList
        data={categories}
        renderItem={({ item }) => (
          <CategoryChip
            category={item}
            isSelected={selectedCategory === item.id}
            onPress={() =>
              setSelectedCategory(selectedCategory === item.id ? null : item.id)
            }
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      />

      {/* Популярные */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Популярные</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>Все</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={popularRestaurants}
        renderItem={({ item }) => (
          <RestaurantCard
            restaurant={item}
            variant="horizontal"
            onPress={() => navigation.navigate('Restaurant', { restaurantId: item.id })}
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />

      {/* Рядом с вами */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Рядом с вами</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>Все</Text>
        </TouchableOpacity>
      </View>
      {(filteredRestaurants.length > 0 ? filteredRestaurants : restaurants).map((restaurant) => (
        <View key={restaurant.id} style={styles.restaurantItem}>
          <RestaurantCard
            restaurant={restaurant}
            onPress={() => navigation.navigate('Restaurant', { restaurantId: restaurant.id })}
          />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 4,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF5722',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  banner: {
    backgroundColor: '#FF5722',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  bannerSubtitle: {
    fontSize: 15,
    color: '#FFE0D6',
    marginTop: 4,
    marginBottom: 12,
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  bannerButtonText: {
    color: '#FF5722',
    fontWeight: '800',
    fontSize: 14,
  },
  bannerEmoji: {
    fontSize: 56,
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
    marginBottom: 0,
  },
  seeAll: {
    fontSize: 14,
    color: '#FF5722',
    fontWeight: '600',
  },
  categoriesList: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  horizontalList: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  restaurantItem: {
    paddingHorizontal: 20,
  },
  bottomSpacer: {
    height: 30,
  },
});
