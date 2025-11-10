import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { formatPrice, formatPercent, getPriceChangeColor } from '../../utils/formatNumber';

const DailyRecommendation = () => {
  const { dailyRecommendation, getStock, toggleFavorite } = useApp();
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const stock = getStock(dailyRecommendation.stockId);
  if (!stock) return null;

  const handleBuy = () => {
    setShowModal(false);
    navigate(`/stock/${stock.id}`);
  };

  const handleAddFavorite = () => {
    toggleFavorite(stock.id);
    setShowModal(false);
  };

  return (
    <>
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm border border-blue-100">
        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span className="text-2xl">💡</span>
          오늘의 추천
        </h3>

        <div className="mb-3">
          <p className="font-semibold text-gray-900 text-lg">{stock.name}</p>
          <p className="text-sm text-gray-600 mt-1">"{dailyRecommendation.reason}"</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          자세히 보기 →
        </button>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`오늘의 추천: ${stock.name}`}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <p className="text-xl font-bold text-gray-900">
              {formatPrice(stock.currentPrice)}
            </p>
            <p className={`text-lg font-semibold ${getPriceChangeColor(stock.changeRate)}`}>
              {formatPercent(stock.changeRate)}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">왜 추천하나요?</h4>
            <ul className="space-y-2">
              {dailyRecommendation.detailReasons.map((reason, index) => (
                <li key={index} className="text-gray-700 text-sm flex items-start">
                  <span className="mr-2">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-gray-700">
              ⚠️ 추천이지만 신중하게 결정하세요
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Button variant="secondary" onClick={handleAddFavorite} fullWidth>
              관심만 두기
            </Button>
            <Button variant="primary" onClick={handleBuy} fullWidth>
              매수하기
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DailyRecommendation;
