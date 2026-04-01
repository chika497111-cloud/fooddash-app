import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useOrders } from '../context/OrderContext';

interface Props {
  navigation: any;
}

export default function ProfileScreen({ navigation }: Props) {
  const { orders } = useOrders();

  const menuItems = [
    { emoji: '📍', title: 'Мои адреса', subtitle: '2 сохранённых адреса' },
    { emoji: '💳', title: 'Способы оплаты', subtitle: 'Visa **** 4242' },
    { emoji: '🎁', title: 'Промокоды', subtitle: '1 активный промокод' },
    { emoji: '⚙️', title: 'Настройки', subtitle: 'Уведомления, язык' },
    { emoji: '❓', title: 'Поддержка', subtitle: 'Помощь и FAQ' },
    { emoji: '📄', title: 'О приложении', subtitle: 'Версия 1.0.0' },
  ];

  const completedOrders = orders.filter((o) => o.status === 'delivered');
  const totalSpent = completedOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Шапка профиля */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>АК</Text>
        </View>
        <Text style={styles.name}>Андрей Кузнецов</Text>
        <Text style={styles.phone}>+7 (999) 123-45-67</Text>
      </View>

      {/* Статистика */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{orders.length}</Text>
          <Text style={styles.statLabel}>Заказов</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalSpent} ₽</Text>
          <Text style={styles.statLabel}>Потрачено</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>4.9</Text>
          <Text style={styles.statLabel}>Рейтинг</Text>
        </View>
      </View>

      {/* История заказов */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>История заказов</Text>
        {orders.length === 0 ? (
          <View style={styles.emptyHistory}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyText}>Заказов пока нет</Text>
          </View>
        ) : (
          orders.slice(0, 5).map((order) => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() => navigation.navigate('Tracking', { orderId: order.id })}
              activeOpacity={0.7}
            >
              <View style={styles.orderHeader}>
                <Text style={styles.orderRestaurant}>{order.restaurantName}</Text>
                <View style={[styles.statusBadge, styles[`status_${order.status}` as keyof typeof styles] as any]}>
                  <Text style={styles.statusText}>
                    {order.status === 'pending'
                      ? 'Принят'
                      : order.status === 'preparing'
                      ? 'Готовится'
                      : order.status === 'delivering'
                      ? 'В пути'
                      : 'Доставлен'}
                  </Text>
                </View>
              </View>
              <Text style={styles.orderItems} numberOfLines={1}>
                {order.items.map((i) => `${i.quantity}x ${i.dish.name}`).join(', ')}
              </Text>
              <View style={styles.orderFooter}>
                <Text style={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
                <Text style={styles.orderTotal}>{order.total} ₽</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* Меню */}
      <View style={styles.section}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} activeOpacity={0.7}>
            <Text style={styles.menuEmoji}>{item.emoji}</Text>
            <View style={styles.menuInfo}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Кнопка выхода */}
      <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7}>
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>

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
    alignItems: 'center',
    paddingTop: 70,
    paddingBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF5722',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: '#888',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FF5722',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#F0E0D8',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 14,
  },
  emptyHistory: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 36,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 15,
    color: '#888',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderRestaurant: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#FFF4EF',
  },
  status_pending: {
    backgroundColor: '#FFF3E0',
  },
  status_preparing: {
    backgroundColor: '#E3F2FD',
  },
  status_delivering: {
    backgroundColor: '#E8F5E9',
  },
  status_delivered: {
    backgroundColor: '#F1F8E9',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5722',
  },
  orderItems: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderDate: {
    fontSize: 12,
    color: '#AAA',
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF5722',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 8,
  },
  menuEmoji: {
    fontSize: 22,
    marginRight: 14,
  },
  menuInfo: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#AAA',
    marginTop: 2,
  },
  menuArrow: {
    fontSize: 22,
    color: '#CCC',
  },
  logoutButton: {
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FF5722',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF5722',
  },
  bottomSpacer: {
    height: 100,
  },
});
