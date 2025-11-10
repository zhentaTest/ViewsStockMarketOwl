import { useParams, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StockHeader from '../components/stock/StockHeader';
import CurrentPrice from '../components/stock/CurrentPrice';
import SimpleChart from '../components/stock/SimpleChart';
import KeyMetrics from '../components/stock/KeyMetrics';
import TradingEntities from '../components/stock/TradingEntities';
import BuyInput from '../components/stock/BuyInput';

const StockDetailPage = () => {
  const { stockId } = useParams();
  const { getStock } = useApp();

  const stock = getStock(stockId);

  if (!stock) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StockHeader stockId={stockId} />

      <main className="pt-[76px] pb-8 px-5 max-w-2xl mx-auto space-y-6">
        <CurrentPrice stock={stock} />
        <SimpleChart stock={stock} />
        <KeyMetrics stock={stock} />
        <TradingEntities stock={stock} />
        <BuyInput stock={stock} />
      </main>
    </div>
  );
};

export default StockDetailPage;
