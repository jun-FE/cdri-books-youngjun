import arrow from '@/assets/icons/arr.png';
import likeLine from '@/assets/icons/likeLine.png';
import likeFill from '@/assets/icons/likeFill.png';
import classNames from 'classnames';
import { useState } from 'react';
import { useLikeStore } from '@/store/likeStore';

const BookList = ({ books }: { books: any }) => {
  const bookListMap = books?.map((book: any) => (
    <BookItem key={book.id} book={book} />
  ));
  return <div>{bookListMap}</div>;
};

export default BookList;

const BookItem = ({ book }: { book: any }) => {
  const [selected, setSelected] = useState(false);
  const { isLiked, toggleLike } = useLikeStore();

  const handleLike = () => {
    toggleLike(book);
  };
  return (
    <div
      style={{
        borderBottom: '1px solid #D2D6DA',
      }}
      className={classNames(
        'flex items-center p-[16px] gap-[48px] justify-between'
      )}
    >
      <div>
        <div
          className={classNames(
            'relative transition-all duration-300',
            selected ? 'w-[210px] h-[280px]' : 'w-[48px] h-[68px]'
          )}
        >
          <button
            onClick={handleLike}
            className={classNames(
              'absolute p-0 bg-transparent border-none',
              selected ? 'top-[8px] right-[8px]' : 'top-[1px] right-[1px]'
            )}
          >
            <img
              src={isLiked(book.isbn) ? likeFill : likeLine}
              alt="like"
              className={classNames(
                selected ? 'w-[24px] h-[24px]' : 'w-[16px] h-[16px]'
              )}
            />
          </button>
          {book.thumbnail ? (
            <img
              src={book.thumbnail}
              alt={book.title}
              className={classNames(
                // selected ? 'w-[210px] h-[280px]' : 'w-[48px] h-[68px]',
                ' w-full h-full'
              )}
            />
          ) : (
            <div
              className={classNames(
                // selected ? 'w-[210px] h-[280px]' : 'w-[48px] h-[68px]',
                ' bg-lightGray flex items-center justify-center text-caption text-text-tertiary transition-all duration-300'
              )}
            >
              이미지 없음
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex justify-between w-full">
          <div className="flex items-center justify-start gap-[16px]">
            <div
              className={classNames(
                'text-title3 text-text-primary  text-left'
                // selected ? 'max-w-[200px]' : 'max-w-[400px]'
              )}
            >
              {book.title}
            </div>
            <div
              className={classNames(
                'text-body2 text-text-secondary min-w-[80px]'
                // selected ? 'max-w-[80px]' : 'max-w-[130px]'
              )}
            >
              {book.authors?.[0] || ''}
            </div>
          </div>

          <div className="text-title3 text-text-primary min-w-[100px] flex items-center">
            {book.sale_price ? book.sale_price.toLocaleString() : ''} 원
          </div>
        </div>
        {selected && (
          <div className="pt-[4px] text-left">
            <div className="py-[12px] text-body2-bold text-text-primary">
              책 소개
            </div>
            <div className="text-[10px] text-text-primary h-[180px] overflow-y-auto ">
              {book.contents || ''}
            </div>
          </div>
        )}
      </div>

      <div
        className={classNames(
          ' gap-[8px] ',
          selected
            ? 'flex flex-col justify-between h-[280px]'
            : 'flex items-center'
        )}
      >
        {!selected && (
          <button className="w-[115px] h-[48px] bg-primary text-white text-caption rounded-[16px] hover:bg-primary-hover">
            구매하기
          </button>
        )}
        <div
          className={classNames('flex justify-end', selected ? ' w-full' : '')}
        >
          <button
            onClick={() => setSelected(!selected)}
            className="w-[115px] h-[48px] bg-lightGray text-text-secondary text-caption rounded-[16px] flex  items-center justify-center gap-[5px]"
          >
            <div>상세보기</div>
            <img
              src={arrow}
              alt="detail"
              className={classNames('w-[14px] h-[8px]', {
                'rotate-180': selected,
              })}
            />
          </button>
        </div>
        {selected && (
          <div className="flex flex-col gap-[8px] w-full">
            <div
              className={classNames(
                'flex items-center justify-end gap-[8px] w-full',
                book.sale_price === book.price && 'hidden'
              )}
            >
              <span className="text-small text-text-secondary">원가</span>
              <span className="text-[18px] text-text-primary line-through">
                {book.price ? book.price.toLocaleString() : ''} 원
              </span>
            </div>
            <div className="flex items-center justify-end gap-[8px] w-full pb-[28px]">
              <span className="text-small text-text-secondary">할인가</span>
              <span className="text-title3 text-text-primary">
                {book.sale_price ? book.sale_price.toLocaleString() : ''} 원
              </span>
            </div>
            <button className="w-[240px] h-[48px] bg-primary text-white text-caption rounded-[16px] hover:bg-primary-hover">
              구매하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
