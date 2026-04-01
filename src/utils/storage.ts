import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@fooddash_onboarding_complete';
const FAVORITES_KEY = '@fooddash_favorites';

export const setOnboardingComplete = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (e) {
    console.error('Ошибка сохранения состояния онбординга:', e);
  }
};

export const getOnboardingComplete = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_KEY);
    return value === 'true';
  } catch (e) {
    console.error('Ошибка чтения состояния онбординга:', e);
    return false;
  }
};

export const getFavorites = async (): Promise<string[]> => {
  try {
    const value = await AsyncStorage.getItem(FAVORITES_KEY);
    return value ? JSON.parse(value) : [];
  } catch (e) {
    console.error('Ошибка чтения избранного:', e);
    return [];
  }
};

export const toggleFavorite = async (restaurantId: string): Promise<string[]> => {
  try {
    const favorites = await getFavorites();
    const index = favorites.indexOf(restaurantId);
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(restaurantId);
    }
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return favorites;
  } catch (e) {
    console.error('Ошибка обновления избранного:', e);
    return [];
  }
};
