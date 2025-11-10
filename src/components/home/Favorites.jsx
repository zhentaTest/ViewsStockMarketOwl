import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatPrice, formatPercent, getPriceChangeColor } from '../../utils/formatNumber';

const Favorites = () => {
  const { favorites, allStocks } = useApp();
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  if (favorites.length === 0) {
    return null; // Don't show if no favorites
  }

  const favoriteStocks = favorites
    .map(id => allStocks.find(s => s.id === id))
    .filter(Boolean);

  const displayStocks = showAll ? favoriteStocks : favoriteStocks.slice(0, 5);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        ⭐ 즐겨찾기 ({favorites.length})
      </h3>

      <div className="space-y-3">
        {displayStocks.map(stock => (
          <div
            key={stock.id}
            onClick={() => navigate(`/stock/${stock.id}`)}
            className="p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-gray-900">{stock.name}</p>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {formatPrice(stock.currentPrice)}
                </p>
                <p className={`text-sm ${getPriceChangeColor(stock.changeRate)}`}>
                  {formatPercent(stock.changeRate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>👤{stock.tradingEntities.individual.ownership}%</span>
              <span>🌏{stock.tradingEntities.foreign.ownership}%</span>
              <span>🏢{stock.tradingEntities.institution.ownership}%</span>
            </div>
          </div>
        ))}
      </div>

      {favorites.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full mt-4 py-2 text-blue-500 text-sm hover:underline"
        >
          {showAll ? '접기' : '더보기'}
        </button>
      )}
    </div>
  );
};

export default Favorites;
