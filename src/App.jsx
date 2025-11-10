import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import StockDetailPage from './pages/StockDetailPage';
import TransactionCompletePage from './pages/TransactionCompletePage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/stock/:stockId" element={<StockDetailPage />} />
          <Route path="/complete" element={<TransactionCompletePage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
