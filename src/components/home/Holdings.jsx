import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatPercent, getPriceChangeColor } from '../../utils/formatNumber';

const Holdings = () => {
  const { holdings, allStocks } = useApp();
  const navigate = useNavigate();

  if (holdings.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 text-center">
        <p className="text-gray-500">보유한 종목이 없습니다</p>
      </div>
    );
  }

  // Update holdings with current prices
  const updatedHoldings = holdings.map(holding => {
    const stock = allStocks.find(s => s.id === holding.id);
    if (stock) {
      const profitRate = ((stock.currentPrice - holding.averagePrice) / holding.averagePrice) * 100;
      return {
        ...holding,
        currentPrice: stock.currentPrice,
        profitRate
      };
    }
    return holding;
  });

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        내 보유 종목 ({holdings.length})
      </h3>

      <div className="space-y-3">
        {updatedHoldings.map(holding => (
          <div
            key={holding.id}
            onClick={() => navigate(`/stock/${holding.id}`)}
            className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
          >
            <div>
              <p className="font-medium text-gray-900">{holding.name}</p>
              <p className="text-sm text-gray-500">{holding.quantity}주</p>
            </div>
            <p className={`text-base font-semibold ${getPriceChangeColor(holding.profitRate)}`}>
              {formatPercent(holding.profitRate)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Holdings;
