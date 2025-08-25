export type SearchPageType = {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
};
export type SearchBookDataType = {
  documents: BookType[];
  meta: SearchPageType;
};
export type BookType = {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  sale_price: number;
  thumbnail: string;
  status: string;
};
export type KeyWordType = 'title' | 'person' | 'publisher' | null;
