import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const StockHeader = ({ stockId }) => {
  const navigate = useNavigate();
  const { getStock, isFavorite, toggleFavorite } = useApp();

  const stock = getStock(stockId);
  if (!stock) return null;

  const favorited = isFavorite(stockId);

  return (
    <header className="bg-white border-b border-gray-200 h-[60px] flex items-center justify-between px-5 fixed top-0 left-0 right-0 z-50">
      <button
        onClick={() => navigate(-1)}
        className="text-gray-600 hover:text-gray-900 flex items-center gap-1"
      >
        <span>←</span>
        <span>뒤로</span>
      </button>

      <h1 className="text-lg font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">
        {stock.name}
      </h1>

      <button
        onClick={() => toggleFavorite(stockId)}
        className="text-2xl"
        aria-label={favorited ? '즐겨찾기 해제' : '즐겨찾기 추가'}
      >
        {favorited ? '★' : '☆'}
      </button>
    </header>
  );
};

export default StockHeader;
