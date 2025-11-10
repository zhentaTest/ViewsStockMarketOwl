import { createContext, useContext, useState, useEffect } from 'react';
import { mockStocks, initialDailyRecommendation } from '../data/mockStocks';
import { initialState, INITIAL_CASH } from '../data/initialState';
import {
  loadUserAsset,
  loadHoldings,
  loadFavorites,
  loadTransactionHistory,
  saveUserAsset,
  saveHoldings,
  saveFavorites,
  saveTransactionHistory
} from '../utils/localStorage';
import {
  calculateTotalAsset,
  calculateAssetChange,
  calculateNewAveragePrice,
  calculateProfitRate,
  calculateProfitAmount
} from '../utils/calculateProfit';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Load initial state from localStorage or use defaults
  const [userAsset, setUserAsset] = useState(() =>
    loadUserAsset(initialState.userAsset)
  );
  const [holdings, setHoldings] = useState(() =>
    loadHoldings(initialState.holdings)
  );
  const [favorites, setFavorites] = useState(() =>
    loadFavorites(initialState.favorites)
  );
  const [transactionHistory, setTransactionHistory] = useState(() =>
    loadTransactionHistory(initialState.transactionHistory)
  );

  // All stocks (mock data)
  const [allStocks] = useState(mockStocks);

  // Daily recommendation
  const [dailyRecommendation] = useState(initialDailyRecommendation);

  // Recalculate asset values whenever holdings change
  useEffect(() => {
    const { totalStockValue, totalAsset } = calculateTotalAsset(
      userAsset.totalCash,
      holdings,
      allStocks
    );
    const { changeAmount, changeRate } = calculateAssetChange(totalAsset, INITIAL_CASH);

    const updatedAsset = {
      ...userAsset,
      totalStockValue,
      totalAsset,
      changeAmount,
      changeRate
    };

    setUserAsset(updatedAsset);
    saveUserAsset(updatedAsset);
  }, [holdings]); // eslint-disable-line react-hooks/exhaustive-deps

  // Get stock by ID
  const getStock = (stockId) => {
    return allStocks.find(stock => stock.id === stockId);
  };

  // Toggle favorite
  const toggleFavorite = (stockId) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(stockId)
        ? prev.filter(id => id !== stockId)
        : [...prev, stockId];
      saveFavorites(newFavorites);
      return newFavorites;
    });
  };

  // Check if stock is favorited
  const isFavorite = (stockId) => {
    return favorites.includes(stockId);
  };

  // Buy stock
  const buyStock = (stockId, quantity) => {
    const stock = getStock(stockId);
    if (!stock) {
      throw new Error('Stock not found');
    }

    const totalCost = stock.currentPrice * quantity;

    // Check if user has enough cash
    if (totalCost > userAsset.totalCash) {
      throw new Error('Insufficient funds');
    }

    // Update holdings
    setHoldings(prev => {
      const existingHolding = prev.find(h => h.id === stockId);
      let newHoldings;

      if (existingHolding) {
        // Update existing holding
        const newAveragePrice = calculateNewAveragePrice(
          existingHolding.quantity,
          existingHolding.averagePrice,
          quantity,
          stock.currentPrice
        );

        newHoldings = prev.map(h =>
          h.id === stockId
            ? {
                ...h,
                quantity: h.quantity + quantity,
                averagePrice: newAveragePrice,
                currentPrice: stock.currentPrice,
                profitRate: calculateProfitRate(stock.currentPrice, newAveragePrice),
                profitAmount: calculateProfitAmount(
                  stock.currentPrice,
                  newAveragePrice,
                  h.quantity + quantity
                )
              }
            : h
        );
      } else {
        // Add new holding
        newHoldings = [
          ...prev,
          {
            id: stockId,
            name: stock.name,
            quantity: quantity,
            averagePrice: stock.currentPrice,
            currentPrice: stock.currentPrice,
            profitRate: 0,
            profitAmount: 0
          }
        ];
      }

      saveHoldings(newHoldings);
      return newHoldings;
    });

    // Update user cash
    const newCash = userAsset.totalCash - totalCost;
    const updatedAsset = {
      ...userAsset,
      totalCash: newCash
    };
    setUserAsset(updatedAsset);
    saveUserAsset(updatedAsset);

    // Add transaction to history
    const transaction = {
      id: `tx${Date.now()}`,
      date: new Date().toISOString(),
      type: 'buy',
      stockId: stockId,
      stockName: stock.name,
      quantity: quantity,
      price: stock.currentPrice,
      totalAmount: totalCost
    };

    setTransactionHistory(prev => {
      const newHistory = [transaction, ...prev];
      saveTransactionHistory(newHistory);
      return newHistory;
    });

    return transaction;
  };

  // Get holding for a specific stock
  const getHolding = (stockId) => {
    return holdings.find(h => h.id === stockId);
  };

  // Search stocks
  const searchStocks = (query) => {
    if (!query) return [];

    const lowerQuery = query.toLowerCase();
    return allStocks.filter(stock =>
      stock.name.toLowerCase().includes(lowerQuery) ||
      stock.id.includes(lowerQuery)
    ).slice(0, 5); // Limit to 5 results
  };

  const value = {
    // State
    userAsset,
    holdings,
    favorites,
    transactionHistory,
    allStocks,
    dailyRecommendation,

    // Methods
    getStock,
    toggleFavorite,
    isFavorite,
    buyStock,
    getHolding,
    searchStocks
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
