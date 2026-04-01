import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useOrders } from '../context/OrderContext';
import OrderStatusBar from '../components/OrderStatusBar';

interface Props {
  navigation: any;
  route: {
    params: {
      orderId: string;
    };
  };
}

export default function TrackingScreen({ navigation, route }: Props) {
  const { orderId } = route.params;
  const { getOrder } = useOrders();
  const [, setTick] = useState(0);

  // Обновление экрана каждые 3 секунды для отслеживания статуса
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const order = getOrder(orderId);

  if (!order) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🤷</Text>
        <Text style={styles.emptyText}>Заказ не найден</Text>
      </View>
    );
  }

  const statusMessages: Record<string, { title: string; subtitle: string }> = {
    pending: {
      title: 'Заказ принят!',
      subtitle: 'Ожидаем подтверждение от ресторана...',
    },
    preparing: {
      title: 'Готовим ваш заказ',
      subtitle: 'Повар уже взялся за дело! Скоро будет готово.',
    },
    delivering: {
      title: 'Курьер в пути',
      subtitle: 'Ваш заказ уже едет к вам. Осталось совсем немного!',
    },
    delivered: {
      title: 'Доставлено!',
      subtitle: 'Приятного аппетита! Не забудьте оценить заказ.',
    },
  };

  const currentMessage = statusMessages[order.status];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Шапка */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Отслеживание</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Статус */}
        <View style={styles.statusCard}>
          <Text style={styles.statusEmoji}>
            {order.status === 'pending'
              ? '📋'
              : order.status === 'preparing'
              ? '👨‍🍳'
              : order.status === 'delivering'
              ? '🛵'
              : '✅'}
          </Text>
          <Text style={styles.statusTitle}>{currentMessage.title}</Text>
          <Text style={styles.statusSubtitle}>{currentMessage.subtitle}</Text>
        </View>

        {/* Прогресс-бар */}
        <View style={styles.progressCard}>
          <OrderStatusBar status={order.status} />
        </View>

        {/* Детали заказа */}
        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Детали заказа</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailEmoji}>🏪</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Ресторан</Text>
              <Text style={styles.detailValue}>{order.restaurantName}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailEmoji}>📍</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Адрес доставки</Text>
              <Text style={styles.detailValue}>{order.address}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailEmoji}>🧾</Text>
            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>Номер заказа</Text>
              <Text style={styles.detailValue}>#{order.id.slice(-6).toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {order.items.map((item) => (
            <View key={item.dish.id} style={styles.orderItem}>
              <Text style={styles.orderItemName}>
                {item.quantity}x {item.dish.name}
              </Text>
              <Text style={styles.orderItemPrice}>{item.dish.price * item.quantity} ₽</Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.orderItem}>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.totalValue}>{order.total} ₽</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Нижняя кнопка */}
      {order.status === 'delivered' && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => navigation.navigate('MainTabs')}
            activeOpacity={0.8}
          >
            <Text style={styles.homeButtonText}>Вернуться на главную</Text>
          </TouchableOpacity>
        </View>
      )}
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
  statusCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 16,
  },
  statusEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  statusTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  statusSubtitle: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  detailsTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailEmoji: {
    fontSize: 22,
    marginRight: 14,
  },
  detailInfo: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#AAA',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E0D8',
    marginVertical: 12,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  orderItemName: {
    fontSize: 14,
    color: '#555',
    flex: 1,
  },
  orderItemPrice: {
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
  homeButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFF4EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    fontWeight: '600',
  },
  bottomSpacer: {
    height: 20,
  },
});
