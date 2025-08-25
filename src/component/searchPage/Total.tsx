const Total = ({ total }: { total: number }) => {
  return (
    <div className="flex items-center gap-[16px] text-caption text-text-tertiary pt-[24px]">
      <div>도서 검색 결과</div>
      <div>
        총 <span className="text-primary">{total}</span>건
      </div>
    </div>
  );
};

export default Total;
