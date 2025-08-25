import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchHistoryStore {
  searchHistory: string[];
  addSearchHistory: (keyword: string) => void;
  removeSearchHistory: (keyword: string) => void;
  getRecentSearches: () => string[];
}

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  persist(
    (set, get) => ({
      searchHistory: [],

      addSearchHistory: (keyword: string) => {
        if (!keyword.trim()) return;

        set((state) => {
          const filtered = state.searchHistory.filter(
            (item) => item !== keyword
          );
          return {
            searchHistory: [keyword, ...filtered].slice(0, 8),
          };
        });
      },

      removeSearchHistory: (keyword: string) => {
        set((state) => ({
          searchHistory: state.searchHistory.filter((item) => item !== keyword),
        }));
      },
      getRecentSearches: () => {
        return get().searchHistory;
      },
    }),
    {
      name: 'search-history-storage',
      partialize: (state) => ({ searchHistory: state.searchHistory }),
    }
  )
);
