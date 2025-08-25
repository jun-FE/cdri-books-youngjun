import Like from '@/pages/Like';
import SearchPage from '@/pages/SearchPage';
import { Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/like" element={<Like />} />
    </Routes>
  );
};

export default App;
