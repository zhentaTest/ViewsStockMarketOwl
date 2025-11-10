# 📈 ViewsStockMarketOwl

A simple and elegant virtual stock trading simulator for learning and practicing investment strategies without risk.

## 🎯 Project Overview

ViewsStockMarketOwl is an educational web application that allows users to practice stock trading with virtual money. Built with a "so simple it feels boring" philosophy, it focuses on clarity and ease of use, making it perfect for beginners learning about stock investments.

### Key Features

- 💰 **Virtual Trading**: Start with 100 million won virtual cash
- 📊 **30 Korean Stocks**: Trade major Korean companies (Samsung, NAVER, Hyundai, etc.)
- 📈 **Price Charts**: View stock price trends over different time periods
- ⭐ **Favorites**: Mark and track your favorite stocks
- 🎯 **Daily Recommendations**: AI-powered daily stock suggestions
- 📱 **Responsive Design**: Works seamlessly on mobile and desktop
- 💾 **Persistent Data**: Your portfolio is saved in browser storage

### Phase 1 Features

This is Phase 1 focusing on UI/UX prototype with mock data:
- ✅ Buy stocks (no sell functionality yet)
- ✅ Real-time portfolio tracking
- ✅ Search and filter stocks
- ✅ Trading entity analysis (individual, foreign, institutional investors)
- ✅ Clean, minimal user interface

## 🛠️ Technology Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v6
- **Charts**: Recharts
- **State Management**: React Context API
- **Data Persistence**: localStorage

## 📋 Prerequisites

- Node.js 18 or higher
- npm (Node Package Manager)

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/zhentaTest/ViewsStockMarketOwl.git
cd ViewsStockMarketOwl
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
ViewsStockMarketOwl/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components (Header, Button, Modal)
│   │   ├── home/            # HomePage components
│   │   └── stock/           # StockDetailPage components
│   ├── pages/               # Page components
│   │   ├── HomePage.jsx
│   │   ├── StockDetailPage.jsx
│   │   └── TransactionCompletePage.jsx
│   ├── context/
│   │   └── AppContext.jsx   # Global state management
│   ├── data/
│   │   ├── mockStocks.js    # 30 Korean stocks mock data
│   │   └── initialState.js  # Initial state configuration
│   ├── utils/
│   │   ├── formatNumber.js  # Number formatting utilities
│   │   ├── formatDate.js    # Date formatting utilities
│   │   ├── calculateProfit.js  # Calculation utilities
│   │   └── localStorage.js  # Browser storage utilities
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles & Tailwind
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # This file
```

## 🎨 Design Philosophy

### Extreme Simplicity
- "So simple it feels boring" - minimal features, maximum clarity
- Every screen understandable within 3 seconds
- Empty space is acceptable and encouraged
- Complex features hidden behind expandable sections

### Korean Stock Market Colors
⚠️ **Important**: Unlike US markets, Korean stock market uses:
- 🔴 **RED = Price UP**
- 🔵 **BLUE = Price DOWN**

This convention is strictly followed throughout the application.

### User Experience Principles
1. **Clarity First**: Information hierarchy is carefully designed
2. **Touch-Friendly**: All buttons minimum 48px for mobile use
3. **Responsive**: Works on all screen sizes (mobile-first approach)
4. **Fast**: Optimized for performance and quick loading

## 💡 How to Use

### 1. Homepage
- View your total assets and profit/loss
- See your holdings and their performance
- Check daily stock recommendations
- Search for stocks to trade
- Access favorite stocks quickly

### 2. Stock Detail Page
- View current price and price charts
- Analyze key metrics
- See trading entity activity (individual/foreign/institutional)
- Buy stocks with real-time validation

### 3. Buy Stocks
1. Navigate to a stock detail page
2. Enter the quantity you want to buy
3. Review the expected cost
4. Confirm your purchase
5. Your portfolio updates automatically

### 4. Track Performance
- Monitor your total asset value
- Check profit/loss for each holding
- View percentage changes

## 📊 Available Stocks

The app includes 30 major Korean stocks across various sectors:

**Technology**: Samsung Electronics, SK Hynix, NAVER, Kakao, LG Electronics
**Automotive**: Hyundai Motor, Kia, Hyundai Mobis
**Bio/Pharma**: Samsung Biologics, Celltrion
**Chemical**: LG Chem, Samsung SDI, POSCO Holdings, SK Innovation
**Financial**: KB Financial, Shinhan Financial, Hana Financial, Kakao Bank
**Construction**: Samsung C&T, Hyundai E&C, GS E&C
**Telecom**: SK Telecom, KT
**Consumer**: LG H&H, Amorepacific
**Gaming**: Krafton, NCSOFT, Netmarble
**Energy**: Doosan Enerbility, KEPCO

## 🔒 Data Privacy

- All data is stored locally in your browser (localStorage)
- No data is sent to external servers
- Clear browser data to reset your portfolio

## 🚧 Current Limitations (Phase 1)

- Mock data only (not real stock prices)
- Buy functionality only (no selling yet)
- No real-time price updates
- No user authentication
- Single portfolio per browser

## 🔮 Future Roadmap

### Phase 2
- Sell functionality
- Backend integration (Supabase)
- User authentication
- Real-time price updates (mock or API)

### Phase 3
- Real Korean stock API integration
- Advanced order types (limit orders, stop-loss)
- More detailed analytics
- Performance charts and metrics

### Phase 4
- Social features
- Gamification (achievements, leaderboards)
- Mobile app (React Native)
- Trading strategies and education

## 🐛 Known Issues

- Chart data is generated randomly (not historically accurate)
- Stock prices don't change in real-time
- No error boundary for JavaScript errors (optional for Phase 1)

## 🤝 Contributing

This is a personal learning project. If you have suggestions or find bugs, please feel free to open an issue.

## 📝 License

This project is licensed under the terms included in the LICENSE file.

## 👨‍💻 Developer

Created as part of a learning project to build a comprehensive stock trading simulator.

## 📞 Support

For questions or issues, please open an issue on the GitHub repository.

---

**Version**: 1.0.0
**Last Updated**: 2024-11-10
**Status**: Phase 1 Complete - UI Prototype with Mock Data

---

## 🎓 Learning Resources

This project demonstrates:
- React 18 features (hooks, context)
- React Router v6 for navigation
- Tailwind CSS v4 for styling
- Recharts for data visualization
- localStorage for data persistence
- Component composition and reusability
- State management with Context API

Perfect for learning modern React development practices!
