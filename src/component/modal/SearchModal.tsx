import { useState } from 'react';
import close from '@/assets/icons/close.png';
import { KeyWordType } from '@/api/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setSearchType: (type: KeyWordType) => void;
  setSearch: (keyword: string) => void;
  addSearchHistory: (keyword: string) => void;
}

const SearchModal = ({
  isOpen,
  onClose,
  setSearchType,
  setSearch,
  addSearchHistory,
}: SearchModalProps) => {
  const [keyword, setKeyword] = useState<string>('');
  const [searchType, setSearchTypeLocal] = useState<
    'title' | 'person' | 'publisher'
  >('title');

  const handleSearch = () => {
    if (keyword.trim()) {
      addSearchHistory(keyword.trim());
      setSearch(keyword.trim());
      setSearchType(searchType);
      setKeyword('');
      setSearchTypeLocal('title');
      onClose();
    }
  };

  const handleClose = () => {
    setKeyword('');
    setSearchTypeLocal('title');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="absolute bottom-[-300px] left-0 ml-[-150px] w-[360px] h-[360px] flex items-center justify-center z-50">
      <div
        className="fixed w-full h-full inset-0 bg-transparent"
        onClick={handleClose}
      />
      <div className="bg-white rounded-lg shadow-lg w-[400px] p-6 relative z-10">
        <div className="flex justify-end items-center mb-4 opacity-50">
          <button onClick={handleClose} className="text-text-tertiary p-1">
            <img src={close} alt="close" className="w-[20px] h-[20px]" />
          </button>
        </div>

        <div className="mb-4 flex gap-[4px]">
          <select
            value={searchType}
            onChange={(e) =>
              setSearchTypeLocal(
                e.target.value as 'title' | 'person' | 'publisher'
              )
            }
            className="text-body2-bold text-text-tertiary w-[100px] p-3 border-0 border-b border-gray-500 rounded-none focus:border-b-primary focus:outline-none bg-white"
          >
            <option value="title">제목</option>
            <option value="publisher">출판사</option>
            <option value="person">저자명</option>
          </select>

          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="검색어를 입력하세요"
            className="text-caption text-text-tertiary w-full p-3 border-0 border-b border-gray-500 rounded-none focus:border-b-primary focus:outline-none bg-white"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        <button
          onClick={handleSearch}
          className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-hover transition-colors"
        >
          검색하기
        </button>
      </div>
    </div>
  );
};

export default SearchModal;
