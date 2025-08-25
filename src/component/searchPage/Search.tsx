import searchIcon from '@/assets/icons/SearchIcon.png';
import { useState } from 'react';
import SearchModal from '@/component/modal/SearchModal';
import { KeyWordType } from '@/api/types';
import classNames from 'classnames';
import { useSearchHistoryStore } from '@/store/searchHistoryStore';
import closeIcon from '@/assets/icons/close.png';

const Search = ({
  setSearch,
  setSearchType,
}: {
  setSearch: (search: string) => void;
  setSearchType: (type: KeyWordType) => void;
}) => {
  const [temp, setTemp] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const { searchHistory, addSearchHistory, removeSearchHistory } =
    useSearchHistoryStore();
  return (
    <div className="w-full flex flex-col items-start">
      <div className="text-title2 text-text-primary pb-[20px]">도서검색</div>
      <div className="flex items-center gap-[16px]">
        <div className="relative w-[480px] bg-lightGray rounded-[100px] p-[10px] ">
          {historyOpen && (
            <div
              className="fixed inset-0 z-10"
              onClick={() => setHistoryOpen(false)}
            />
          )}
          <div className="w-full flex items-center gap-[12px] relative z-20">
            <img className="w-[30px] h-[30px]" src={searchIcon} alt="search" />
            <input
              type="text"
              placeholder="검색어를 입력하세요"
              className="w-full h-full bg-transparent outline-none text-caption text-text-tertiary border-none"
              onChange={(e) => setTemp(e.target.value)}
              onFocus={() => setHistoryOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addSearchHistory(temp);
                  setSearch(temp);
                  setSearchType(null);
                  setHistoryOpen(false);
                }
              }}
            />
          </div>
          <div
            className={classNames(
              historyOpen && searchHistory.length > 0 ? 'block' : 'hidden',
              'w-[480px] absolute right-0 top-[50%] left-0 p-[10px] bg-lightGray z-10 rounded-[30px] rounded-t-none'
            )}
          >
            {searchHistory.map((keyword, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 hover:bg-gray-200 rounded cursor-pointer"
                onClick={() => {
                  setTemp(keyword);
                  setSearch(keyword);
                  setHistoryOpen(false);
                }}
              >
                <span className="text-caption text-text-primary pl-[37px]">
                  {keyword}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSearchHistory(keyword);
                  }}
                  className="text-text-tertiary hover:text-text-primary text-xs p-0 bg-transparent"
                >
                  <img
                    src={closeIcon}
                    alt="close"
                    className="w-[24px] h-[24px]"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setIsModalOpen(true)}
            className="p-[10px] bg-white text-text-tertiary rounded-[8px] border border-text-tertiary text-body2 hover:border-primary hover:text-primary transition-colors"
          >
            상세검색
          </button>
          <SearchModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            setSearchType={setSearchType}
            setSearch={setSearch}
            addSearchHistory={addSearchHistory}
          />
        </div>
      </div>
    </div>
  );
};

export default Search;
