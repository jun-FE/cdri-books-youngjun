import classNames from 'classnames';
import { useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const page = useLocation();
  const navigate = useNavigate();
  return (
    <div className="flex justify-between items-center w-full h-[80px]">
      <div className="w-[33.3%]">
        <button className="text-title1 text-text-primary">
          CERTICOS BOOKS
        </button>
      </div>
      <div className="flex gap-[56px] w-[33.3%] justify-center">
        <button
          onClick={() => navigate('/')}
          className={classNames('text-body1 text-text-primary p-0')}
        >
          도서 검색
          <div
            className={classNames(
              'h-[2px] bg-primary transition-all duration-300 ease-in-out mt-[4px]',
              page.pathname === '/' ? 'w-full' : 'w-0'
            )}
          />
        </button>
        <button
          onClick={() => navigate('/like')}
          className="text-body1 text-text-primary p-0"
        >
          내가 찜한 책
          <div
            className={classNames(
              'h-[2px] bg-primary transition-all duration-300 ease-in-out mt-[4px]',
              page.pathname === '/like' ? 'w-full' : 'w-0'
            )}
          />
        </button>
      </div>
      <div className="w-[33.3%]" />
    </div>
  );
};

export default Header;
