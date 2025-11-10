export const INITIAL_CASH = 100000000; // 100 million won

export const initialState = {
  userAsset: {
    totalCash: INITIAL_CASH,
    totalStockValue: 0,
    totalAsset: INITIAL_CASH,
    changeRate: 0,
    changeAmount: 0
  },
  holdings: [],
  favorites: [],
  transactionHistory: []
};
