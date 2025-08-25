import LayoutWrapper from '@/component/layout/LayoutWrapper';
import Search from '@/component/searchPage/Search';
import SearchContent from '@/component/searchPage/SearchContent';
import Total from '@/component/searchPage/Total';
import { BookType, KeyWordType } from '@/api/types';
import { useSearchBooks } from '@/hooks/useApi';
import { useEffect, useState } from 'react';

const SearchPage = () => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [books, setBooks] = useState<BookType[]>([]);
  const [searchType, setSearchType] = useState<KeyWordType>(null);

  const { data, isLoading, isError } = useSearchBooks({
    query: search,
    size: '10',
    page: currentPage.toString(),
    target: searchType,
  });

  useEffect(() => {
    if (data) {
      setTotal(data.meta.total_count);
      setBooks(data.documents);
    }
  }, [data]);

  const handlePageChange = (page: number, pageSize: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  if (isLoading) {
    return (
      <LayoutWrapper>
        <Search setSearch={setSearch} setSearchType={setSearchType} />
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-body2 text-text-secondary">
              도서를 검색하고 있습니다...
            </p>
          </div>
        </div>
      </LayoutWrapper>
    );
  }

  if (isError) {
    return (
      <LayoutWrapper>
        <Search setSearch={setSearch} setSearchType={setSearchType} />
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-red-500">⚠️</span>
            </div>
            <p className="text-title3 text-text-primary mb-2">
              검색 중 오류가 발생했습니다
            </p>
            <p className="text-body2 text-text-secondary">
              잠시 후 다시 시도해주세요
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              다시 시도
            </button>
          </div>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <LayoutWrapper>
      <Search setSearch={setSearch} setSearchType={setSearchType} />
      <Total total={total} />
      <SearchContent
        books={books}
        page={data?.meta}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </LayoutWrapper>
  );
};

export default SearchPage;
