import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (coin) => {
        set((state) => {
          if (!state.favorites.some(fav => fav.id === coin.id)) {
            return { favorites: [...state.favorites, coin] };
          }
          return state;
        });
      },
      removeFavorite: (coinId) => {
        set((state) => ({
          favorites: state.favorites.filter(fav => fav.id!== coinId),
        }));
      },
      isFavorite: (coinId) => {
        return get().favorites.some(fav => fav.id === coinId);
      },
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useFavoritesStore;