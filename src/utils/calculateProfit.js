// Calculate profit rate for a holding
export const calculateProfitRate = (currentPrice, averagePrice) => {
  if (!averagePrice || averagePrice === 0) return 0;
  return ((currentPrice - averagePrice) / averagePrice) * 100;
};

// Calculate profit amount for a holding
export const calculateProfitAmount = (currentPrice, averagePrice, quantity) => {
  return (currentPrice - averagePrice) * quantity;
};

// Calculate new average price when buying more of same stock
export const calculateNewAveragePrice = (
  existingQuantity,
  existingAveragePrice,
  newQuantity,
  newPrice
) => {
  const existingTotal = existingQuantity * existingAveragePrice;
  const newTotal = newQuantity * newPrice;
  const totalQuantity = existingQuantity + newQuantity;

  return (existingTotal + newTotal) / totalQuantity;
};

// Calculate total asset value
export const calculateTotalAsset = (totalCash, holdings, allStocks) => {
  let totalStockValue = 0;

  holdings.forEach(holding => {
    const stock = allStocks.find(s => s.id === holding.id);
    if (stock) {
      totalStockValue += holding.quantity * stock.currentPrice;
    }
  });

  return {
    totalStockValue,
    totalAsset: totalCash + totalStockValue
  };
};

// Calculate asset change from initial
export const calculateAssetChange = (totalAsset, initialAsset = 100000000) => {
  const changeAmount = totalAsset - initialAsset;
  const changeRate = (changeAmount / initialAsset) * 100;

  return {
    changeAmount,
    changeRate
  };
};
