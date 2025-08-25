import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BookType } from '@/api/types';

interface LikeStore {
  likedBooks: BookType[];
  addLike: (book: BookType) => void;
  removeLike: (bookId: string) => void;
  isLiked: (bookId: string) => boolean;
  toggleLike: (book: BookType) => void;
}

export const useLikeStore = create<LikeStore>()(
  persist(
    (set, get) => ({
      likedBooks: [],

      addLike: (book: BookType) => {
        set((state) => ({
          likedBooks: [...state.likedBooks, book],
        }));
      },

      removeLike: (bookId: string) => {
        set((state) => ({
          likedBooks: state.likedBooks.filter((book) => book.isbn !== bookId),
        }));
      },

      isLiked: (bookId: string) => {
        return get().likedBooks.some((book) => book.isbn === bookId);
      },

      toggleLike: (book: BookType) => {
        const isLiked = get().isLiked(book.isbn);
        if (isLiked) {
          get().removeLike(book.isbn);
        } else {
          get().addLike(book);
        }
      },
    }),
    {
      name: 'like-storage',
      partialize: (state) => ({ likedBooks: state.likedBooks }),
    }
  )
);
