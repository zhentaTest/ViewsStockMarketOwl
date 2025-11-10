import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { formatPrice } from '../../utils/formatNumber';

const BuyInput = ({ stock }) => {
  const [quantity, setQuantity] = useState(1);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [error, setError] = useState('');
  const { userAsset, buyStock, getHolding } = useApp();
  const navigate = useNavigate();

  const expectedCost = stock.currentPrice * quantity;
  const canAfford = expectedCost <= userAsset.totalCash;
  const isValid = quantity >= 1 && canAfford;

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setQuantity(value);

    if (value < 1) {
      setError('수량은 1 이상이어야 합니다');
    } else if (value * stock.currentPrice > userAsset.totalCash) {
      setError('보유 자산이 부족합니다');
    } else {
      setError('');
    }
  };

  const handleBuyClick = () => {
    if (!isValid) return;
    setShowConfirmModal(true);
  };

  const handleConfirmBuy = () => {
    try {
      const transaction = buyStock(stock.id, quantity);
      setShowConfirmModal(false);

      // Navigate to completion page
      const holding = getHolding(stock.id);
      navigate('/complete', {
        state: {
          stockName: stock.name,
          quantity: transaction.quantity,
          totalQuantity: holding?.quantity || quantity
        }
      });
    } catch (err) {
      setError(err.message);
      setShowConfirmModal(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky bottom-4">
        <h3 className="text-lg font-bold text-gray-900 mb-4">몇 주 살까요?</h3>

        <div className="flex items-center gap-3 mb-4">
          <input
            type="number"
            value={quantity}
            onChange={handleQuantityChange}
            min="1"
            className="w-32 h-12 px-4 text-center text-lg font-medium border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <span className="text-gray-600">주</span>
        </div>

        <div className="mb-4">
          <p className="text-lg font-semibold text-gray-900">
            예상 금액: {formatPrice(expectedCost)}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            보유 자산: {formatPrice(userAsset.totalCash)}
          </p>
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 p-2 rounded mb-4">{error}</p>
        )}

        <Button
          variant="primary"
          onClick={handleBuyClick}
          disabled={!isValid}
          fullWidth
        >
          매수하기
        </Button>
      </div>

      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="매수 확정"
      >
        <div className="space-y-4">
          <p className="text-lg text-gray-900">
            <span className="font-bold">{stock.name} {quantity}주</span>를 사시겠어요?
          </p>

          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <p className="text-gray-700">
              예상 금액: <span className="font-semibold">{formatPrice(expectedCost)}</span>
            </p>
            <p className="text-sm text-gray-600">
              (현재 보유 자산: {formatPrice(userAsset.totalCash)})
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              variant="secondary"
              onClick={() => setShowConfirmModal(false)}
              fullWidth
            >
              취소
            </Button>
            <Button variant="primary" onClick={handleConfirmBuy} fullWidth>
              매수 확정
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default BuyInput;
