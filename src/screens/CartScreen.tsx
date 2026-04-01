import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useCart } from '../context/CartContext';
import CartItemComponent from '../components/CartItem';

interface Props {
  navigation: any;
}

export default function CartScreen({ navigation }: Props) {
  const { items, updateQuantity, removeItem, subtotal, deliveryFee, total, restaurantName } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const finalTotal = total - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'FOOD20') {
      setPromoApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Корзина пуста</Text>
        <Text style={styles.emptySubtitle}>
          Добавьте вкусные блюда из любимых ресторанов
        </Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.8}
        >
          <Text style={styles.emptyButtonText}>Перейти к ресторанам</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Корзина</Text>
          <Text style={styles.restaurantLabel}>из {restaurantName}</Text>
        </View>

        {/* Товары */}
        <View style={styles.itemsList}>
          {items.map((item) => (
            <CartItemComponent
              key={item.dish.id}
              item={item}
              onIncrease={() => updateQuantity(item.dish.id, item.quantity + 1)}
              onDecrease={() => updateQuantity(item.dish.id, item.quantity - 1)}
              onRemove={() => removeItem(item.dish.id)}
            />
          ))}
        </View>

        {/* Промокод */}
        <View style={styles.promoSection}>
          <Text style={styles.promoTitle}>Промокод</Text>
          <View style={styles.promoRow}>
            <TextInput
              style={styles.promoInput}
              placeholder="Введите промокод"
              placeholderTextColor="#BBB"
              value={promoCode}
              onChangeText={setPromoCode}
              autoCapitalize="characters"
            />
            <TouchableOpacity
              style={[styles.promoButton, promoApplied && styles.promoButtonApplied]}
              onPress={handleApplyPromo}
              activeOpacity={0.7}
            >
              <Text style={styles.promoButtonText}>
                {promoApplied ? '✓' : 'Применить'}
              </Text>
            </TouchableOpacity>
          </View>
          {promoApplied && (
            <Text style={styles.promoSuccess}>Скидка 20% применена!</Text>
          )}
        </View>

        {/* Итого */}
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Подытог</Text>
            <Text style={styles.summaryValue}>{subtotal} ₽</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Доставка</Text>
            <Text style={styles.summaryValue}>{deliveryFee} ₽</Text>
          </View>
          {promoApplied && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Скидка</Text>
              <Text style={[styles.summaryValue, styles.discountText]}>-{discount} ₽</Text>
            </View>
          )}
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.totalValue}>{finalTotal} ₽</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Кнопка оформления */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => navigation.navigate('Checkout')}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutText}>Оформить заказ · {finalTotal} ₽</Text>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  restaurantLabel: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  itemsList: {
    paddingHorizontal: 20,
  },
  promoSection: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    fontSize: 15,
    color: '#333',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F0E0D8',
  },
  promoButton: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
  },
  promoButtonApplied: {
    backgroundColor: '#4CAF50',
  },
  promoButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  promoSuccess: {
    color: '#4CAF50',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  summary: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#888',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  discountText: {
    color: '#4CAF50',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E0D8',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF5722',
  },
  footer: {
    padding: 20,
    paddingBottom: 36,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  checkoutButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFF4EF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 20,
  },
});
