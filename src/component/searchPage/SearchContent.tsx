import { Pagination } from 'antd';
import BookList from './BookList';
import { Empty } from './Empty';
import { BookType, SearchPageType } from '@/api/types';

const SearchContent = ({
  books,
  page,
  currentPage,
  onPageChange,
}: {
  books: BookType[];
  page?: SearchPageType;
  currentPage: number;
  onPageChange: (page: number, pageSize: number) => void;
}) => {
  return (
    <div className="py-[36px]">
      {books?.length === 0 ? <Empty /> : <BookList books={books} />}

      {page && books.length > 0 && (
        <div className="flex justify-center mt-8">
          <Pagination
            current={currentPage}
            total={page.total_count}
            pageSize={10}
            showSizeChanger={false}
            showQuickJumper
            showTotal={(total, range) =>
              `${range[0]}-${range[1]} / 총 ${total}개`
            }
            onChange={onPageChange}
            className="pagination-primary"
          />
        </div>
      )}
    </div>
  );
};

export default SearchContent;
