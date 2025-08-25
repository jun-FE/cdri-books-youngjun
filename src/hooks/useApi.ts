import { useQuery } from '@tanstack/react-query';
import { getSearchBooks } from '../api/services';
import { KeyWordType } from '@/api/types';

export const useSearchBooks = (
  params?: {
    query?: string;
    size?: string;
    page?: string;
    target?: KeyWordType;
  },
  enabled = true
) => {
  return useQuery({
    queryKey: ['search-books', params],
    queryFn: () => getSearchBooks(params),
    enabled,
  });
};
