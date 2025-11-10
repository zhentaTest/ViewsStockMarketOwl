// Storage keys
const STORAGE_KEYS = {
  USER_ASSET: 'viewsstock_userasset',
  HOLDINGS: 'viewsstock_holdings',
  FAVORITES: 'viewsstock_favorites',
  HISTORY: 'viewsstock_history'
};

// Save data to localStorage
export const saveToLocalStorage = (key, data) => {
  try {
    const jsonString = JSON.stringify(data);
    localStorage.setItem(key, jsonString);
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

// Load data from localStorage
export const loadFromLocalStorage = (key, defaultValue = null) => {
  try {
    const jsonString = localStorage.getItem(key);
    if (jsonString === null) {
      return defaultValue;
    }
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

// Clear specific key from localStorage
export const clearFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Clear all app data from localStorage
export const clearAllData = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing all data:', error);
    return false;
  }
};

// Specific save functions
export const saveUserAsset = (userAsset) => {
  return saveToLocalStorage(STORAGE_KEYS.USER_ASSET, userAsset);
};

export const loadUserAsset = (defaultValue) => {
  return loadFromLocalStorage(STORAGE_KEYS.USER_ASSET, defaultValue);
};

export const saveHoldings = (holdings) => {
  return saveToLocalStorage(STORAGE_KEYS.HOLDINGS, holdings);
};

export const loadHoldings = (defaultValue = []) => {
  return loadFromLocalStorage(STORAGE_KEYS.HOLDINGS, defaultValue);
};

export const saveFavorites = (favorites) => {
  return saveToLocalStorage(STORAGE_KEYS.FAVORITES, favorites);
};

export const loadFavorites = (defaultValue = []) => {
  return loadFromLocalStorage(STORAGE_KEYS.FAVORITES, defaultValue);
};

export const saveTransactionHistory = (history) => {
  return saveToLocalStorage(STORAGE_KEYS.HISTORY, history);
};

export const loadTransactionHistory = (defaultValue = []) => {
  return loadFromLocalStorage(STORAGE_KEYS.HISTORY, defaultValue);
};
