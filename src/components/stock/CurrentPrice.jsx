import { formatPrice, formatPercent, getPriceChangeColor } from '../../utils/formatNumber';

const CurrentPrice = ({ stock }) => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 mb-2">현재가</p>
      <div className="flex items-end gap-3">
        <h2 className="text-4xl font-bold text-gray-900">
          {formatPrice(stock.currentPrice)}
        </h2>
        <p className={`text-2xl font-semibold ${getPriceChangeColor(stock.changeRate)} mb-1`}>
          {formatPercent(stock.changeRate)}
        </p>
      </div>
    </div>
  );
};

export default CurrentPrice;
