import LayoutWrapper from '@/component/layout/LayoutWrapper';
import { useLikeStore } from '@/store/likeStore';
import BookList from '@/component/searchPage/BookList';
import { useState } from 'react';

const Like = () => {
  const { likedBooks } = useLikeStore();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // 현재 페이지의 책들만 가져오기
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentBooks = likedBooks.slice(startIndex, endIndex);

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LayoutWrapper>
      <div className="w-full">
        <div className="text-title2 text-text-primary pb-[20px]">
          내가 찜한 책
        </div>
        {likedBooks.length === 0 ? (
          <div className="flex items-center justify-center h-[400px]">
            <div className="text-center">
              <p className="text-body2 text-text-secondary">
                아직 찜한 책이 없습니다
              </p>
              <p className="text-caption text-text-tertiary mt-2">
                도서 검색에서 마음에 드는 책을 찜해보세요!
              </p>
            </div>
          </div>
        ) : (
          <>
            <BookList books={currentBooks} />
            {/* 페이지네이션 */}
            {likedBooks.length > pageSize && (
              <div className="flex justify-center mt-8">
                <div className="flex gap-2">
                  {Array.from(
                    { length: Math.ceil(likedBooks.length / pageSize) },
                    (_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => handlePageChange(i + 1)}
                        className={`px-3 py-2 rounded-lg border transition-colors ${
                          currentPage === i + 1
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-text-primary border-gray-300 hover:border-primary hover:text-primary'
                        }`}
                      >
                        {i + 1}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </LayoutWrapper>
  );
};

export default Like;
