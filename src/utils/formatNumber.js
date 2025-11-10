// Format number with Korean units (조, 억, 만)
export const formatCurrency = (num) => {
  if (!num && num !== 0) return '₩0';

  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  // 1조 이상
  if (absNum >= 1000000000000) {
    const trillion = Math.floor(absNum / 1000000000000);
    return `${sign}${trillion}조`;
  }

  // 1억 이상
  if (absNum >= 100000000) {
    const hundredMillion = Math.floor(absNum / 100000000);
    return `${sign}${hundredMillion}억`;
  }

  // 1만 이상
  if (absNum >= 10000) {
    const tenThousand = Math.floor(absNum / 10000);
    return `${sign}${tenThousand}만`;
  }

  // 1만 미만
  return `${sign}₩${absNum.toLocaleString()}`;
};

// Format number with commas and currency symbol
export const formatPrice = (num) => {
  if (!num && num !== 0) return '₩0';
  return `₩${Math.round(num).toLocaleString()}`;
};

// Format percentage with sign
export const formatPercent = (num, decimals = 1) => {
  if (!num && num !== 0) return '0.0%';

  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(decimals)}%`;
};

// Format large amounts (for trading entities)
export const formatAmount = (num) => {
  if (!num && num !== 0) return '0';

  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '+';

  // 1조 이상
  if (absNum >= 1000000000000) {
    const trillion = (absNum / 1000000000000).toFixed(1);
    return `${sign}${trillion}조`;
  }

  // 1억 이상
  if (absNum >= 100000000) {
    const hundredMillion = Math.round(absNum / 100000000);
    return `${sign}${hundredMillion}억`;
  }

  // 1만 이상
  if (absNum >= 10000) {
    const tenThousand = Math.round(absNum / 10000);
    return `${sign}${tenThousand}만`;
  }

  return `${sign}${absNum.toLocaleString()}`;
};

// Get color class for price change (Korean market: red=up, blue=down)
export const getPriceChangeColor = (value) => {
  if (value > 0) return 'text-stock-up'; // Red for up
  if (value < 0) return 'text-stock-down'; // Blue for down
  return 'text-gray-600';
};
