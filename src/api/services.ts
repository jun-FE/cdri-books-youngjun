import { kakaoApi } from './apiBase';
import { SearchBookDataType } from './types';

export const getSearchBooks = async (params?: {
  query?: string;
  size?: string;
  page?: string;
  target?: 'title' | 'person' | 'publisher' | null;
}): Promise<SearchBookDataType> => {
  const response = await kakaoApi.get('/v3/search/book', { params });
  return response.data;
};
