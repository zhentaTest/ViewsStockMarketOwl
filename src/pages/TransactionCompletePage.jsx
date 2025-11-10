import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/common/Button';

const TransactionCompletePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { stockName, quantity, totalQuantity } = location.state || {};

  useEffect(() => {
    if (!stockName) {
      navigate('/', { replace: true });
    }
  }, [stockName, navigate]);

  if (!stockName) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5">
      <div className="text-center max-w-md w-full">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl text-green-600">✓</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {stockName} {quantity}주 샀어요
          </h1>

          <p className="text-base text-gray-600">
            이제 {stockName} {totalQuantity}주 갖고 있어요
          </p>
        </div>

        <Button variant="primary" onClick={() => navigate('/')} fullWidth>
          확인
        </Button>
      </div>
    </div>
  );
};

export default TransactionCompletePage;
