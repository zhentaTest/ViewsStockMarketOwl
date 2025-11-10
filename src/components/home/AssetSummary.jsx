import { useApp } from '../../context/AppContext';
import { formatPrice, formatPercent, getPriceChangeColor } from '../../utils/formatNumber';

const AssetSummary = () => {
  const { userAsset } = useApp();

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-sm border border-gray-100">
      <p className="text-sm text-gray-500 mb-2">내 자산</p>
      <div className="flex items-end gap-3">
        <h2 className="text-3xl font-bold text-gray-900">
          {formatPrice(userAsset.totalAsset)}
        </h2>
        <p className={`text-xl font-semibold ${getPriceChangeColor(userAsset.changeRate)} mb-1`}>
          {formatPercent(userAsset.changeRate)}
        </p>
      </div>
    </div>
  );
};

export default AssetSummary;
