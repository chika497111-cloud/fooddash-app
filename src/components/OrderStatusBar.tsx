import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { OrderStatus } from '../types';

interface Props {
  status: OrderStatus;
}

const STATUSES: { key: OrderStatus; label: string; emoji: string }[] = [
  { key: 'pending', label: 'Принят', emoji: '📋' },
  { key: 'preparing', label: 'Готовится', emoji: '👨‍🍳' },
  { key: 'delivering', label: 'В пути', emoji: '🛵' },
  { key: 'delivered', label: 'Доставлен', emoji: '✅' },
];

export default function OrderStatusBar({ status }: Props) {
  const currentIndex = STATUSES.findIndex((s) => s.key === status);

  return (
    <View style={styles.container}>
      {STATUSES.map((s, index) => {
        const isActive = index <= currentIndex;
        const isLast = index === STATUSES.length - 1;

        return (
          <View key={s.key} style={styles.stepWrapper}>
            <View style={styles.step}>
              <View style={[styles.circle, isActive && styles.circleActive]}>
                <Text style={styles.emoji}>{s.emoji}</Text>
              </View>
              <Text style={[styles.label, isActive && styles.labelActive]}>{s.label}</Text>
            </View>
            {!isLast && (
              <View style={[styles.line, isActive && index < currentIndex && styles.lineActive]} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  stepWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  step: {
    alignItems: 'center',
    width: 60,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0E0D8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  circleActive: {
    backgroundColor: '#FF5722',
  },
  emoji: {
    fontSize: 22,
  },
  label: {
    fontSize: 11,
    color: '#AAA',
    fontWeight: '600',
    textAlign: 'center',
  },
  labelActive: {
    color: '#FF5722',
  },
  line: {
    flex: 1,
    height: 3,
    backgroundColor: '#F0E0D8',
    marginTop: 22,
    marginHorizontal: -4,
    borderRadius: 2,
  },
  lineActive: {
    backgroundColor: '#FF5722',
  },
});
