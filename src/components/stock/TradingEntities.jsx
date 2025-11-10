import { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { formatAmount } from '../../utils/formatNumber';
import { formatDateWithToday } from '../../utils/formatDate';

const TradingEntities = ({ stock }) => {
  const [showModal, setShowModal] = useState(false);

  const getTrendText = (trend) => {
    switch (trend) {
      case 'buying':
        return { text: '매수 중', color: 'text-stock-up', arrow: '↗' };
      case 'selling':
        return { text: '매도 중', color: 'text-stock-down', arrow: '↘' };
      default:
        return { text: '보합', color: 'text-gray-600', arrow: '→' };
    }
  };

  const entities = [
    { icon: '👤', name: '개인', key: 'individual' },
    { icon: '🌏', name: '외국인', key: 'foreign' },
    { icon: '🏢', name: '기관', key: 'institution' }
  ];

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">누가 사고팔나요?</h3>

        <div className="space-y-3">
          {entities.map(entity => {
            const data = stock.tradingEntities[entity.key];
            const trend = getTrendText(data.trend);

            return (
              <div
                key={entity.key}
                className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{entity.icon}</span>
                  <span className="font-medium text-gray-900">{entity.name}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-gray-900">{data.ownership}%</span>
                  <span className={`text-sm ${trend.color} flex items-center gap-1`}>
                    {trend.text} <span className="text-base">{trend.arrow}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <Button
          variant="minimal"
          onClick={() => setShowModal(true)}
          className="w-full mt-4"
        >
          자세히 보기
        </Button>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="최근 3일간 매매 동향"
      >
        <div className="space-y-4">
          {stock.tradingHistory.map((day, index) => (
            <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
              <p className="font-bold text-gray-900 mb-2">
                {formatDateWithToday(day.date)}
              </p>

              <div className="space-y-2 ml-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>👤</span>
                    <span>개인</span>
                  </span>
                  <span className={day.individual < 0 ? 'text-stock-down' : 'text-stock-up'}>
                    {formatAmount(day.individual)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🌏</span>
                    <span>외국인</span>
                  </span>
                  <span className={day.foreign < 0 ? 'text-stock-down' : 'text-stock-up'}>
                    {formatAmount(day.foreign)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🏢</span>
                    <span>기관</span>
                  </span>
                  <span className={day.institution < 0 ? 'text-stock-down' : 'text-stock-up'}>
                    {formatAmount(day.institution)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 whitespace-pre-line">
              💡 {stock.insight}
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default TradingEntities;
