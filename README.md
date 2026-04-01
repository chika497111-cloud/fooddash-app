# FoodDash

[![React Native](https://img.shields.io/badge/React%20Native-0.76-blue?logo=react)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Приложение для доставки еды с теплым и дружелюбным дизайном. Построено на React Native (Expo) с TypeScript.

---

## Возможности

| Функция | Описание |
|---------|----------|
| Онбординг | 3 слайда с возможностью пропуска |
| Главная | Категории, баннер, популярные и ближайшие рестораны |
| Ресторан | Меню, сгруппированное по категориям, добавление в избранное |
| Блюдо | Детальная карточка с выбором количества |
| Корзина | Список товаров, промокод, расчет итогов |
| Оформление | Адрес, способ оплаты, подтверждение |
| Отслеживание | Статус-бар с прогрессом доставки в реальном времени |
| Профиль | Статистика, история заказов, настройки |
| Избранное | Сохраненные рестораны |

## Скриншоты

> Скриншоты будут добавлены после первого запуска приложения.

## Структура проекта

```
fooddash-app/
├── App.tsx                          # Точка входа
├── app.json                         # Конфигурация Expo
├── package.json                     # Зависимости
├── tsconfig.json                    # Конфигурация TypeScript
├── babel.config.js                  # Конфигурация Babel
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx         # Stack + Bottom Tabs навигация
│   ├── screens/
│   │   ├── OnboardingScreen.tsx     # Онбординг (3 слайда)
│   │   ├── HomeScreen.tsx           # Главный экран
│   │   ├── RestaurantScreen.tsx     # Страница ресторана
│   │   ├── DishScreen.tsx           # Карточка блюда
│   │   ├── CartScreen.tsx           # Корзина
│   │   ├── CheckoutScreen.tsx       # Оформление заказа
│   │   ├── TrackingScreen.tsx       # Отслеживание заказа
│   │   ├── ProfileScreen.tsx        # Профиль пользователя
│   │   └── FavoritesScreen.tsx      # Избранные рестораны
│   ├── components/
│   │   ├── RestaurantCard.tsx       # Карточка ресторана
│   │   ├── DishCard.tsx             # Карточка блюда
│   │   ├── CartItem.tsx             # Элемент корзины
│   │   ├── CategoryChip.tsx         # Чип категории
│   │   └── OrderStatusBar.tsx       # Прогресс-бар статуса заказа
│   ├── context/
│   │   ├── CartContext.tsx           # Контекст корзины (useReducer)
│   │   └── OrderContext.tsx          # Контекст заказов
│   ├── data/
│   │   └── mockData.ts              # Мок-данные (6 ресторанов, 30 блюд)
│   ├── types/
│   │   └── index.ts                 # TypeScript интерфейсы
│   └── utils/
│       └── storage.ts               # AsyncStorage утилиты
├── assets/
│   └── .gitkeep
├── .gitignore
├── LICENSE                          # MIT License
└── README.md
```

## Дизайн

- **Фон:** теплый кремовый (#FFF4EF)
- **Акцентный цвет:** оранжевый (#FF5722)
- **Скругления:** 16px
- **Стиль:** аппетитный, дружелюбный, минималистичный

## Установка и запуск

```bash
# Клонировать репозиторий
git clone <repo-url>
cd fooddash-app

# Установить зависимости
npm install

# Запустить проект
npx expo start
```

После запуска:
- Нажмите `a` для Android эмулятора
- Нажмите `i` для iOS симулятора
- Отсканируйте QR-код в Expo Go на телефоне

## Технологии

- **React Native** 0.76 с Expo SDK 52
- **TypeScript** для типобезопасности
- **React Navigation** (Stack + Bottom Tabs)
- **React Context** + useReducer для управления состоянием
- **AsyncStorage** для локального хранения данных

## Лицензия

[MIT](./LICENSE) &copy; 2026 Freeland
