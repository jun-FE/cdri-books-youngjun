import Header from './Header';

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-screen flex flex-col justify-between items-center">
      <Header />
      <div className="w-[960px] h-full overflow-y-auto py-[60px]">
        {children}
      </div>
    </div>
  );
};

export default LayoutWrapper;
