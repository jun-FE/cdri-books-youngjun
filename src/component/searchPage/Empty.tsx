import empty from '@/assets/imgs/icon_book.png';

export const Empty = () => {
  return (
    <div className="flex flex-col items-center gap-[16px] pt-[120px]">
      <img src={empty} alt="empty" className="w-[80px] h-[80px]" />
      <div className="text-caption text-text-tertiary pt-[24px]">
        검색 결과가 없습니다.
      </div>
    </div>
  );
};
