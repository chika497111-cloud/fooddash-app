import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

interface Props {
  navigation: any;
}

export default function CheckoutScreen({ navigation }: Props) {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { createOrder } = useOrders();

  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [comment, setComment] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');

  const handleConfirmOrder = () => {
    if (!address.trim()) {
      Alert.alert('Внимание', 'Пожалуйста, укажите адрес доставки');
      return;
    }

    const fullAddress = apartment ? `${address}, кв. ${apartment}` : address;
    const orderId = createOrder(items, total, deliveryFee, fullAddress);
    clearCart();
    navigation.navigate('Tracking', { orderId });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Оформление</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Адрес */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 Адрес доставки</Text>
          <TextInput
            style={styles.input}
            placeholder="Улица и номер дома"
            placeholderTextColor="#BBB"
            value={address}
            onChangeText={setAddress}
          />
          <TextInput
            style={styles.input}
            placeholder="Квартира / офис"
            placeholderTextColor="#BBB"
            value={apartment}
            onChangeText={setApartment}
          />
          <TextInput
            style={[styles.input, styles.commentInput]}
            placeholder="Комментарий курьеру"
            placeholderTextColor="#BBB"
            value={comment}
            onChangeText={setComment}
            multiline
          />
        </View>

        {/* Способ оплаты */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💳 Способ оплаты</Text>
          <TouchableOpacity
            style={[styles.paymentOption, paymentMethod === 'card' && styles.paymentOptionActive]}
            onPress={() => setPaymentMethod('card')}
          >
            <Text style={styles.paymentEmoji}>💳</Text>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentName}>Банковская карта</Text>
              <Text style={styles.paymentDesc}>**** 4242</Text>
            </View>
            <View style={[styles.radio, paymentMethod === 'card' && styles.radioActive]}>
              {paymentMethod === 'card' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentOption, paymentMethod === 'cash' && styles.paymentOptionActive]}
            onPress={() => setPaymentMethod('cash')}
          >
            <Text style={styles.paymentEmoji}>💵</Text>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentName}>Наличные</Text>
              <Text style={styles.paymentDesc}>Оплата при получении</Text>
            </View>
            <View style={[styles.radio, paymentMethod === 'cash' && styles.radioActive]}>
              {paymentMethod === 'cash' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Сводка заказа */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🧾 Ваш заказ</Text>
          {items.map((item) => (
            <View key={item.dish.id} style={styles.orderItem}>
              <Text style={styles.orderItemName} numberOfLines={1}>
                {item.quantity}x {item.dish.name}
              </Text>
              <Text style={styles.orderItemPrice}>{item.dish.price * item.quantity} ₽</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.orderItem}>
            <Text style={styles.summaryLabel}>Подытог</Text>
            <Text style={styles.summaryValue}>{subtotal} ₽</Text>
          </View>
          <View style={styles.orderItem}>
            <Text style={styles.summaryLabel}>Доставка</Text>
            <Text style={styles.summaryValue}>{deliveryFee} ₽</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderItem}>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.totalValue}>{total} ₽</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Кнопка подтверждения */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmOrder}
          activeOpacity={0.8}
        >
          <Text style={styles.confirmText}>Подтвердить заказ</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backArrow: {
    fontSize: 26,
    color: '#1A1A1A',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  placeholder: {
    width: 26,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#FFF4EF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
  },
  commentInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0E0D8',
    marginBottom: 10,
  },
  paymentOptionActive: {
    borderColor: '#FF5722',
    backgroundColor: '#FFF8F5',
  },
  paymentEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  paymentDesc: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: '#FF5722',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF5722',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderItemName: {
    fontSize: 14,
    color: '#555',
    flex: 1,
    marginRight: 10,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E0D8',
    marginVertical: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#888',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 17,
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
  confirmButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 20,
  },
});
