// Helper function to generate realistic chart data
const generateChartData = (currentPrice, days) => {
  const data = [];
  const now = new Date();
  let price = currentPrice;

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Add some realistic volatility (±1-3% per day)
    const changePercent = (Math.random() - 0.5) * 6; // -3% to +3%
    const change = price * (changePercent / 100);
    price = Math.max(price + change, currentPrice * 0.7); // Don't go below 70% of current

    data.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price)
    });
  }

  // Ensure last day matches current price
  if (data.length > 0) {
    data[data.length - 1].price = currentPrice;
  }

  return data;
};

// 30 Major Korean Stocks
export const mockStocks = [
  // 1. Samsung Electronics
  {
    id: "005930",
    name: "삼성전자",
    currentPrice: 71200,
    changeRate: 1.5,
    changeAmount: 1050,
    previousClose: 70150,
    chartData: {
      oneWeek: generateChartData(71200, 7),
      oneMonth: generateChartData(71200, 30),
      threeMonths: generateChartData(71200, 90)
    },
    metrics: [
      {
        icon: "👤",
        label: "외국인 보유",
        value: "48%",
        description: "외국인이 절반 가까이 보유"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "425조",
        description: "한국 1위 대기업"
      },
      {
        icon: "📊",
        label: "거래량",
        value: "평소의 1.2배",
        description: "관심이 조금 높아짐"
      }
    ],
    tradingEntities: {
      individual: { ownership: 48, trend: "selling", amount: -120000000000 },
      foreign: { ownership: 32, trend: "buying", amount: 80000000000 },
      institution: { ownership: 20, trend: "neutral", amount: 40000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -120000000000, foreign: 80000000000, institution: 40000000000 },
      { date: "2024-11-09", individual: -80000000000, foreign: 60000000000, institution: 20000000000 },
      { date: "2024-11-08", individual: -50000000000, foreign: 30000000000, institution: 20000000000 }
    ],
    insight: "외국인이 3일 연속 매수 중\n개인은 계속 팔고 있음"
  },

  // 2. SK Hynix
  {
    id: "000660",
    name: "SK하이닉스",
    currentPrice: 135000,
    changeRate: 2.3,
    changeAmount: 3000,
    previousClose: 132000,
    chartData: {
      oneWeek: generateChartData(135000, 7),
      oneMonth: generateChartData(135000, 30),
      threeMonths: generateChartData(135000, 90)
    },
    metrics: [
      {
        icon: "🌏",
        label: "외국인 보유",
        value: "52%",
        description: "외국인이 과반 보유 중"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "98조",
        description: "반도체 2위 기업"
      },
      {
        icon: "📈",
        label: "실적 전망",
        value: "긍정적",
        description: "AI 메모리 수요 증가"
      }
    ],
    tradingEntities: {
      individual: { ownership: 32, trend: "buying", amount: 50000000000 },
      foreign: { ownership: 52, trend: "buying", amount: 120000000000 },
      institution: { ownership: 16, trend: "neutral", amount: -30000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 50000000000, foreign: 120000000000, institution: -30000000000 },
      { date: "2024-11-09", individual: 30000000000, foreign: 100000000000, institution: -20000000000 },
      { date: "2024-11-08", individual: 20000000000, foreign: 80000000000, institution: -10000000000 }
    ],
    insight: "외국인과 개인이 함께 매수\nAI 메모리 수혜주로 주목"
  },

  // 3. NAVER
  {
    id: "035420",
    name: "NAVER",
    currentPrice: 238000,
    changeRate: 3.2,
    changeAmount: 7400,
    previousClose: 230600,
    chartData: {
      oneWeek: generateChartData(238000, 7),
      oneMonth: generateChartData(238000, 30),
      threeMonths: generateChartData(238000, 90)
    },
    metrics: [
      {
        icon: "🤖",
        label: "AI 투자",
        value: "적극적",
        description: "생성형 AI 서비스 확대"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "39조",
        description: "국내 1위 포털"
      },
      {
        icon: "📊",
        label: "거래량",
        value: "평소의 2.1배",
        description: "매수 관심 급증"
      }
    ],
    tradingEntities: {
      individual: { ownership: 42, trend: "buying", amount: 80000000000 },
      foreign: { ownership: 38, trend: "buying", amount: 150000000000 },
      institution: { ownership: 20, trend: "selling", amount: -50000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 80000000000, foreign: 150000000000, institution: -50000000000 },
      { date: "2024-11-09", individual: 60000000000, foreign: 120000000000, institution: -30000000000 },
      { date: "2024-11-08", individual: 40000000000, foreign: 100000000000, institution: -20000000000 }
    ],
    insight: "외국인이 3일 연속 매수 중\nAI 서비스 확장 기대감"
  },

  // 4. Kakao
  {
    id: "035720",
    name: "카카오",
    currentPrice: 45300,
    changeRate: -2.1,
    changeAmount: -970,
    previousClose: 46270,
    chartData: {
      oneWeek: generateChartData(45300, 7),
      oneMonth: generateChartData(45300, 30),
      threeMonths: generateChartData(45300, 90)
    },
    metrics: [
      {
        icon: "👥",
        label: "MAU",
        value: "4,700만",
        description: "국민 메신저 카카오톡"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "19조",
        description: "플랫폼 기업"
      },
      {
        icon: "📉",
        label: "최근 추세",
        value: "조정 중",
        description: "규제 우려"
      }
    ],
    tradingEntities: {
      individual: { ownership: 65, trend: "selling", amount: -80000000000 },
      foreign: { ownership: 25, trend: "neutral", amount: 20000000000 },
      institution: { ownership: 10, trend: "buying", amount: 60000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -80000000000, foreign: 20000000000, institution: 60000000000 },
      { date: "2024-11-09", individual: -60000000000, foreign: 15000000000, institution: 45000000000 },
      { date: "2024-11-08", individual: -40000000000, foreign: 10000000000, institution: 30000000000 }
    ],
    insight: "개인이 매도하고 기관이 매수\n저점 매수 시기일 수도"
  },

  // 5. LG Electronics
  {
    id: "066570",
    name: "LG전자",
    currentPrice: 98500,
    changeRate: 0.8,
    changeAmount: 780,
    previousClose: 97720,
    chartData: {
      oneWeek: generateChartData(98500, 7),
      oneMonth: generateChartData(98500, 30),
      threeMonths: generateChartData(98500, 90)
    },
    metrics: [
      {
        icon: "🏠",
        label: "가전 점유율",
        value: "세계 2위",
        description: "프리미엄 가전 강자"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "16조",
        description: "종합 가전 기업"
      },
      {
        icon: "🚗",
        label: "차량부품",
        value: "성장 중",
        description: "전기차 부품 진출"
      }
    ],
    tradingEntities: {
      individual: { ownership: 55, trend: "neutral", amount: -10000000000 },
      foreign: { ownership: 28, trend: "buying", amount: 30000000000 },
      institution: { ownership: 17, trend: "selling", amount: -20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -10000000000, foreign: 30000000000, institution: -20000000000 },
      { date: "2024-11-09", individual: 5000000000, foreign: 25000000000, institution: -30000000000 },
      { date: "2024-11-08", individual: -5000000000, foreign: 20000000000, institution: -15000000000 }
    ],
    insight: "외국인이 꾸준히 매수\n전기차 부품 사업 주목"
  },

  // 6. Hyundai Motor
  {
    id: "005380",
    name: "현대차",
    currentPrice: 195000,
    changeRate: 1.8,
    changeAmount: 3450,
    previousClose: 191550,
    chartData: {
      oneWeek: generateChartData(195000, 7),
      oneMonth: generateChartData(195000, 30),
      threeMonths: generateChartData(195000, 90)
    },
    metrics: [
      {
        icon: "🚗",
        label: "글로벌 판매",
        value: "세계 3위",
        description: "전 세계 자동차 판매"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "42조",
        description: "자동차 1위"
      },
      {
        icon: "⚡",
        label: "전기차",
        value: "적극 투자",
        description: "아이오닉 브랜드 성공"
      }
    ],
    tradingEntities: {
      individual: { ownership: 45, trend: "buying", amount: 60000000000 },
      foreign: { ownership: 35, trend: "buying", amount: 80000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 60000000000, foreign: 80000000000, institution: -20000000000 },
      { date: "2024-11-09", individual: 50000000000, foreign: 70000000000, institution: -30000000000 },
      { date: "2024-11-08", individual: 40000000000, foreign: 60000000000, institution: -20000000000 }
    ],
    insight: "개인과 외국인 모두 매수\n전기차 판매 호조"
  },

  // 7. Kia
  {
    id: "000270",
    name: "기아",
    currentPrice: 89200,
    changeRate: 2.1,
    changeAmount: 1830,
    previousClose: 87370,
    chartData: {
      oneWeek: generateChartData(89200, 7),
      oneMonth: generateChartData(89200, 30),
      threeMonths: generateChartData(89200, 90)
    },
    metrics: [
      {
        icon: "🎨",
        label: "디자인",
        value: "수상 다수",
        description: "혁신적 디자인으로 주목"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "28조",
        description: "현대차 계열"
      },
      {
        icon: "📈",
        label: "영업이익",
        value: "사상 최대",
        description: "수익성 개선"
      }
    ],
    tradingEntities: {
      individual: { ownership: 48, trend: "buying", amount: 45000000000 },
      foreign: { ownership: 32, trend: "buying", amount: 60000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -15000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 45000000000, foreign: 60000000000, institution: -15000000000 },
      { date: "2024-11-09", individual: 35000000000, foreign: 50000000000, institution: -10000000000 },
      { date: "2024-11-08", individual: 25000000000, foreign: 40000000000, institution: -5000000000 }
    ],
    insight: "실적 호조로 매수세 유입\n수익성이 크게 개선됨"
  },

  // 8. Hyundai Mobis
  {
    id: "012330",
    name: "현대모비스",
    currentPrice: 235000,
    changeRate: 0.5,
    changeAmount: 1170,
    previousClose: 233830,
    chartData: {
      oneWeek: generateChartData(235000, 7),
      oneMonth: generateChartData(235000, 30),
      threeMonths: generateChartData(235000, 90)
    },
    metrics: [
      {
        icon: "🔧",
        label: "부품 공급",
        value: "세계 7위",
        description: "자동차 부품 제조"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "33조",
        description: "부품 1위"
      },
      {
        icon: "🤖",
        label: "자율주행",
        value: "기술 개발",
        description: "미래 먹거리 준비"
      }
    ],
    tradingEntities: {
      individual: { ownership: 40, trend: "neutral", amount: 10000000000 },
      foreign: { ownership: 38, trend: "buying", amount: 40000000000 },
      institution: { ownership: 22, trend: "selling", amount: -30000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 10000000000, foreign: 40000000000, institution: -30000000000 },
      { date: "2024-11-09", individual: 5000000000, foreign: 35000000000, institution: -25000000000 },
      { date: "2024-11-08", individual: -5000000000, foreign: 30000000000, institution: -20000000000 }
    ],
    insight: "외국인이 꾸준히 매수\n자율주행 기술에 주목"
  },

  // 9. Samsung Biologics
  {
    id: "207940",
    name: "삼성바이오로직스",
    currentPrice: 845000,
    changeRate: 1.2,
    changeAmount: 10020,
    previousClose: 834980,
    chartData: {
      oneWeek: generateChartData(845000, 7),
      oneMonth: generateChartData(845000, 30),
      threeMonths: generateChartData(845000, 90)
    },
    metrics: [
      {
        icon: "🏭",
        label: "생산 능력",
        value: "세계 1위",
        description: "바이오의약품 위탁생산"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "59조",
        description: "바이오 대장주"
      },
      {
        icon: "📈",
        label: "수주",
        value: "계속 증가",
        description: "글로벌 수요 증가"
      }
    ],
    tradingEntities: {
      individual: { ownership: 25, trend: "selling", amount: -30000000000 },
      foreign: { ownership: 55, trend: "buying", amount: 100000000000 },
      institution: { ownership: 20, trend: "buying", amount: 40000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -30000000000, foreign: 100000000000, institution: 40000000000 },
      { date: "2024-11-09", individual: -25000000000, foreign: 80000000000, institution: 35000000000 },
      { date: "2024-11-08", individual: -20000000000, foreign: 60000000000, institution: 30000000000 }
    ],
    insight: "외국인이 대량 매수 중\n글로벌 제약사 수주 증가"
  },

  // 10. Celltrion
  {
    id: "068270",
    name: "셀트리온",
    currentPrice: 172000,
    changeRate: -1.5,
    changeAmount: -2610,
    previousClose: 174610,
    chartData: {
      oneWeek: generateChartData(172000, 7),
      oneMonth: generateChartData(172000, 30),
      threeMonths: generateChartData(172000, 90)
    },
    metrics: [
      {
        icon: "💊",
        label: "바이오시밀러",
        value: "세계 선두",
        description: "복제 바이오의약품"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "23조",
        description: "바이오 2위"
      },
      {
        icon: "🌍",
        label: "수출",
        value: "미국/유럽",
        description: "글로벌 판매 확대"
      }
    ],
    tradingEntities: {
      individual: { ownership: 58, trend: "selling", amount: -60000000000 },
      foreign: { ownership: 28, trend: "buying", amount: 40000000000 },
      institution: { ownership: 14, trend: "buying", amount: 20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -60000000000, foreign: 40000000000, institution: 20000000000 },
      { date: "2024-11-09", individual: -50000000000, foreign: 35000000000, institution: 15000000000 },
      { date: "2024-11-08", individual: -40000000000, foreign: 30000000000, institution: 10000000000 }
    ],
    insight: "개인 매도, 외국인 매수\n저점 매수 기회일 수도"
  },

  // 11. LG Chem
  {
    id: "051910",
    name: "LG화학",
    currentPrice: 385000,
    changeRate: 1.9,
    changeAmount: 7180,
    previousClose: 377820,
    chartData: {
      oneWeek: generateChartData(385000, 7),
      oneMonth: generateChartData(385000, 30),
      threeMonths: generateChartData(385000, 90)
    },
    metrics: [
      {
        icon: "🔋",
        label: "배터리",
        value: "세계 2위",
        description: "전기차 배터리 제조"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "27조",
        description: "화학/배터리"
      },
      {
        icon: "⚡",
        label: "수주",
        value: "꾸준함",
        description: "GM, 테슬라 등 공급"
      }
    ],
    tradingEntities: {
      individual: { ownership: 38, trend: "buying", amount: 50000000000 },
      foreign: { ownership: 42, trend: "buying", amount: 70000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -10000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 50000000000, foreign: 70000000000, institution: -10000000000 },
      { date: "2024-11-09", individual: 40000000000, foreign: 60000000000, institution: -5000000000 },
      { date: "2024-11-08", individual: 30000000000, foreign: 50000000000, institution: 0 }
    ],
    insight: "배터리 수요 증가 기대\n개인과 외국인 동반 매수"
  },

  // 12. Samsung SDI
  {
    id: "006400",
    name: "삼성SDI",
    currentPrice: 465000,
    changeRate: 2.5,
    changeAmount: 11350,
    previousClose: 453650,
    chartData: {
      oneWeek: generateChartData(465000, 7),
      oneMonth: generateChartData(465000, 30),
      threeMonths: generateChartData(465000, 90)
    },
    metrics: [
      {
        icon: "🔋",
        label: "배터리",
        value: "프리미엄",
        description: "각형 배터리 강자"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "32조",
        description: "배터리 1위"
      },
      {
        icon: "🏆",
        label: "기술력",
        value: "세계 최고",
        description: "BMW, 포드 등 납품"
      }
    ],
    tradingEntities: {
      individual: { ownership: 42, trend: "buying", amount: 80000000000 },
      foreign: { ownership: 38, trend: "buying", amount: 120000000000 },
      institution: { ownership: 20, trend: "selling", amount: -50000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 80000000000, foreign: 120000000000, institution: -50000000000 },
      { date: "2024-11-09", individual: 70000000000, foreign: 100000000000, institution: -40000000000 },
      { date: "2024-11-08", individual: 60000000000, foreign: 80000000000, institution: -30000000000 }
    ],
    insight: "전기차 배터리 대장주\n개인·외국인 동반 매수"
  },

  // 13. POSCO Holdings
  {
    id: "005490",
    name: "POSCO홀딩스",
    currentPrice: 385000,
    changeRate: -0.8,
    changeAmount: -3100,
    previousClose: 388100,
    chartData: {
      oneWeek: generateChartData(385000, 7),
      oneMonth: generateChartData(385000, 30),
      threeMonths: generateChartData(385000, 90)
    },
    metrics: [
      {
        icon: "⚙️",
        label: "철강",
        value: "세계 6위",
        description: "철강 생산"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "30조",
        description: "철강 1위"
      },
      {
        icon: "🔋",
        label: "2차전지",
        value: "소재 진출",
        description: "배터리 원재료 생산"
      }
    ],
    tradingEntities: {
      individual: { ownership: 45, trend: "neutral", amount: 5000000000 },
      foreign: { ownership: 35, trend: "selling", amount: -30000000000 },
      institution: { ownership: 20, trend: "buying", amount: 25000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 5000000000, foreign: -30000000000, institution: 25000000000 },
      { date: "2024-11-09", individual: -5000000000, foreign: -25000000000, institution: 30000000000 },
      { date: "2024-11-08", individual: 10000000000, foreign: -20000000000, institution: 10000000000 }
    ],
    insight: "외국인 매도, 기관 매수\n2차전지 소재 사업 주목"
  },

  // 14. SK Innovation
  {
    id: "096770",
    name: "SK이노베이션",
    currentPrice: 138000,
    changeRate: 1.3,
    changeAmount: 1770,
    previousClose: 136230,
    chartData: {
      oneWeek: generateChartData(138000, 7),
      oneMonth: generateChartData(138000, 30),
      threeMonths: generateChartData(138000, 90)
    },
    metrics: [
      {
        icon: "🛢️",
        label: "정유",
        value: "국내 2위",
        description: "석유화학 사업"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "9.7조",
        description: "에너지/화학"
      },
      {
        icon: "🔋",
        label: "배터리",
        value: "SK온",
        description: "배터리 자회사 보유"
      }
    ],
    tradingEntities: {
      individual: { ownership: 52, trend: "buying", amount: 40000000000 },
      foreign: { ownership: 30, trend: "neutral", amount: 10000000000 },
      institution: { ownership: 18, trend: "buying", amount: 30000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 40000000000, foreign: 10000000000, institution: 30000000000 },
      { date: "2024-11-09", individual: 35000000000, foreign: 5000000000, institution: 25000000000 },
      { date: "2024-11-08", individual: 30000000000, foreign: 0, institution: 20000000000 }
    ],
    insight: "개인과 기관이 매수 중\nSK온 상장 기대감"
  },

  // 15. KB Financial
  {
    id: "105560",
    name: "KB금융",
    currentPrice: 67500,
    changeRate: 0.9,
    changeAmount: 600,
    previousClose: 66900,
    chartData: {
      oneWeek: generateChartData(67500, 7),
      oneMonth: generateChartData(67500, 30),
      threeMonths: generateChartData(67500, 90)
    },
    metrics: [
      {
        icon: "🏦",
        label: "은행",
        value: "국내 1위",
        description: "KB국민은행 등"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "28조",
        description: "금융 1위"
      },
      {
        icon: "💵",
        label: "배당",
        value: "5.2%",
        description: "높은 배당 수익률"
      }
    ],
    tradingEntities: {
      individual: { ownership: 35, trend: "buying", amount: 30000000000 },
      foreign: { ownership: 45, trend: "buying", amount: 50000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -10000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 30000000000, foreign: 50000000000, institution: -10000000000 },
      { date: "2024-11-09", individual: 25000000000, foreign: 45000000000, institution: -5000000000 },
      { date: "2024-11-08", individual: 20000000000, foreign: 40000000000, institution: 0 }
    ],
    insight: "높은 배당으로 인기\n외국인 꾸준히 매수"
  },

  // 16. Shinhan Financial
  {
    id: "055550",
    name: "신한지주",
    currentPrice: 41200,
    changeRate: 0.5,
    changeAmount: 205,
    previousClose: 40995,
    chartData: {
      oneWeek: generateChartData(41200, 7),
      oneMonth: generateChartData(41200, 30),
      threeMonths: generateChartData(41200, 90)
    },
    metrics: [
      {
        icon: "🏦",
        label: "은행",
        value: "국내 2위",
        description: "신한은행 등"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "24조",
        description: "금융 2위"
      },
      {
        icon: "💵",
        label: "배당",
        value: "4.8%",
        description: "안정적 배당"
      }
    ],
    tradingEntities: {
      individual: { ownership: 38, trend: "neutral", amount: 5000000000 },
      foreign: { ownership: 42, trend: "buying", amount: 35000000000 },
      institution: { ownership: 20, trend: "selling", amount: -20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 5000000000, foreign: 35000000000, institution: -20000000000 },
      { date: "2024-11-09", individual: -5000000000, foreign: 30000000000, institution: -15000000000 },
      { date: "2024-11-08", individual: 10000000000, foreign: 25000000000, institution: -10000000000 }
    ],
    insight: "외국인이 꾸준히 매수\n금리 인하 수혜 예상"
  },

  // 17. Hana Financial
  {
    id: "086790",
    name: "하나금융지주",
    currentPrice: 58300,
    changeRate: 1.2,
    changeAmount: 690,
    previousClose: 57610,
    chartData: {
      oneWeek: generateChartData(58300, 7),
      oneMonth: generateChartData(58300, 30),
      threeMonths: generateChartData(58300, 90)
    },
    metrics: [
      {
        icon: "🏦",
        label: "은행",
        value: "국내 3위",
        description: "하나은행 등"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "19조",
        description: "금융 3위"
      },
      {
        icon: "💵",
        label: "배당",
        value: "5.5%",
        description: "배당 매력적"
      }
    ],
    tradingEntities: {
      individual: { ownership: 40, trend: "buying", amount: 25000000000 },
      foreign: { ownership: 40, trend: "buying", amount: 40000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -10000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 25000000000, foreign: 40000000000, institution: -10000000000 },
      { date: "2024-11-09", individual: 20000000000, foreign: 35000000000, institution: -5000000000 },
      { date: "2024-11-08", individual: 15000000000, foreign: 30000000000, institution: 0 }
    ],
    insight: "배당 매력으로 매수세\n개인·외국인 동반 매수"
  },

  // 18. Kakao Bank
  {
    id: "323410",
    name: "카카오뱅크",
    currentPrice: 24500,
    changeRate: -1.2,
    changeAmount: -297,
    previousClose: 24797,
    chartData: {
      oneWeek: generateChartData(24500, 7),
      oneMonth: generateChartData(24500, 30),
      threeMonths: generateChartData(24500, 90)
    },
    metrics: [
      {
        icon: "📱",
        label: "인터넷은행",
        value: "1위",
        description: "모바일 뱅킹 선두"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "10조",
        description: "인터넷 은행"
      },
      {
        icon: "👥",
        label: "고객",
        value: "2,000만",
        description: "빠른 고객 증가"
      }
    ],
    tradingEntities: {
      individual: { ownership: 75, trend: "selling", amount: -40000000000 },
      foreign: { ownership: 15, trend: "buying", amount: 20000000000 },
      institution: { ownership: 10, trend: "buying", amount: 20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -40000000000, foreign: 20000000000, institution: 20000000000 },
      { date: "2024-11-09", individual: -35000000000, foreign: 18000000000, institution: 17000000000 },
      { date: "2024-11-08", individual: -30000000000, foreign: 15000000000, institution: 15000000000 }
    ],
    insight: "개인 매도, 기관 매수\n저점 기회일 수 있음"
  },

  // 19. Samsung C&T
  {
    id: "028260",
    name: "삼성물산",
    currentPrice: 135000,
    changeRate: 0.7,
    changeAmount: 937,
    previousClose: 134063,
    chartData: {
      oneWeek: generateChartData(135000, 7),
      oneMonth: generateChartData(135000, 30),
      threeMonths: generateChartData(135000, 90)
    },
    metrics: [
      {
        icon: "🏗️",
        label: "건설",
        value: "국내 1위",
        description: "플랜트 건설"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "19조",
        description: "종합상사"
      },
      {
        icon: "🌍",
        label: "해외",
        value: "수주 증가",
        description: "중동 프로젝트"
      }
    ],
    tradingEntities: {
      individual: { ownership: 42, trend: "neutral", amount: 5000000000 },
      foreign: { ownership: 38, trend: "buying", amount: 30000000000 },
      institution: { ownership: 20, trend: "selling", amount: -25000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 5000000000, foreign: 30000000000, institution: -25000000000 },
      { date: "2024-11-09", individual: -5000000000, foreign: 25000000000, institution: -20000000000 },
      { date: "2024-11-08", individual: 10000000000, foreign: 20000000000, institution: -15000000000 }
    ],
    insight: "외국인이 매수 중\n해외 건설 수주 기대"
  },

  // 20. Hyundai Engineering & Construction
  {
    id: "000720",
    name: "현대건설",
    currentPrice: 34500,
    changeRate: 1.5,
    changeAmount: 510,
    previousClose: 33990,
    chartData: {
      oneWeek: generateChartData(34500, 7),
      oneMonth: generateChartData(34500, 30),
      threeMonths: generateChartData(34500, 90)
    },
    metrics: [
      {
        icon: "🏗️",
        label: "건설",
        value: "대형 건설사",
        description: "주택·플랜트"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "6조",
        description: "건설 업체"
      },
      {
        icon: "🏠",
        label: "힐스테이트",
        value: "브랜드",
        description: "주택 브랜드"
      }
    ],
    tradingEntities: {
      individual: { ownership: 55, trend: "buying", amount: 20000000000 },
      foreign: { ownership: 25, trend: "neutral", amount: 5000000000 },
      institution: { ownership: 20, trend: "buying", amount: 15000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 20000000000, foreign: 5000000000, institution: 15000000000 },
      { date: "2024-11-09", individual: 18000000000, foreign: 3000000000, institution: 12000000000 },
      { date: "2024-11-08", individual: 15000000000, foreign: 0, institution: 10000000000 }
    ],
    insight: "개인과 기관 매수\n재건축 사업 기대"
  },

  // 21. GS Engineering & Construction
  {
    id: "006360",
    name: "GS건설",
    currentPrice: 28900,
    changeRate: -0.7,
    changeAmount: -203,
    previousClose: 29103,
    chartData: {
      oneWeek: generateChartData(28900, 7),
      oneMonth: generateChartData(28900, 30),
      threeMonths: generateChartData(28900, 90)
    },
    metrics: [
      {
        icon: "🏗️",
        label: "건설",
        value: "종합 건설",
        description: "주택·토목"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "2.3조",
        description: "건설 업체"
      },
      {
        icon: "🏠",
        label: "자이",
        value: "브랜드",
        description: "프리미엄 주택"
      }
    ],
    tradingEntities: {
      individual: { ownership: 58, trend: "neutral", amount: -5000000000 },
      foreign: { ownership: 22, trend: "selling", amount: -15000000000 },
      institution: { ownership: 20, trend: "buying", amount: 20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -5000000000, foreign: -15000000000, institution: 20000000000 },
      { date: "2024-11-09", individual: 0, foreign: -12000000000, institution: 18000000000 },
      { date: "2024-11-08", individual: 5000000000, foreign: -10000000000, institution: 15000000000 }
    ],
    insight: "기관이 매수 중\n외국인은 매도"
  },

  // 22. SK Telecom
  {
    id: "017670",
    name: "SK텔레콤",
    currentPrice: 54300,
    changeRate: 0.4,
    changeAmount: 217,
    previousClose: 54083,
    chartData: {
      oneWeek: generateChartData(54300, 7),
      oneMonth: generateChartData(54300, 30),
      threeMonths: generateChartData(54300, 90)
    },
    metrics: [
      {
        icon: "📱",
        label: "통신",
        value: "1위",
        description: "이동통신 점유율 1위"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "37조",
        description: "통신 1위"
      },
      {
        icon: "💵",
        label: "배당",
        value: "6.5%",
        description: "높은 배당"
      }
    ],
    tradingEntities: {
      individual: { ownership: 42, trend: "buying", amount: 20000000000 },
      foreign: { ownership: 38, trend: "neutral", amount: 5000000000 },
      institution: { ownership: 20, trend: "buying", amount: 15000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 20000000000, foreign: 5000000000, institution: 15000000000 },
      { date: "2024-11-09", individual: 18000000000, foreign: 0, institution: 12000000000 },
      { date: "2024-11-08", individual: 15000000000, foreign: -5000000000, institution: 10000000000 }
    ],
    insight: "배당 매력으로 매수\n안정적 통신주"
  },

  // 23. KT
  {
    id: "030200",
    name: "KT",
    currentPrice: 39800,
    changeRate: 0.8,
    changeAmount: 316,
    previousClose: 39484,
    chartData: {
      oneWeek: generateChartData(39800, 7),
      oneMonth: generateChartData(39800, 30),
      threeMonths: generateChartData(39800, 90)
    },
    metrics: [
      {
        icon: "📱",
        label: "통신",
        value: "2위",
        description: "유무선 통신"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "19조",
        description: "통신 2위"
      },
      {
        icon: "💵",
        label: "배당",
        value: "7.2%",
        description: "매우 높은 배당"
      }
    ],
    tradingEntities: {
      individual: { ownership: 48, trend: "buying", amount: 25000000000 },
      foreign: { ownership: 32, trend: "buying", amount: 20000000000 },
      institution: { ownership: 20, trend: "neutral", amount: -5000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 25000000000, foreign: 20000000000, institution: -5000000000 },
      { date: "2024-11-09", individual: 22000000000, foreign: 18000000000, institution: 0 },
      { date: "2024-11-08", individual: 20000000000, foreign: 15000000000, institution: 5000000000 }
    ],
    insight: "고배당주로 인기\n개인·외국인 동반 매수"
  },

  // 24. LG Household & Health Care
  {
    id: "051900",
    name: "LG생활건강",
    currentPrice: 345000,
    changeRate: -0.9,
    changeAmount: -3130,
    previousClose: 348130,
    chartData: {
      oneWeek: generateChartData(345000, 7),
      oneMonth: generateChartData(345000, 30),
      threeMonths: generateChartData(345000, 90)
    },
    metrics: [
      {
        icon: "🧴",
        label: "화장품",
        value: "1위",
        description: "후, 숨, 빌리프 등"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "24조",
        description: "생활용품"
      },
      {
        icon: "🇨🇳",
        label: "중국",
        value: "매출 둔화",
        description: "중국 시장 어려움"
      }
    ],
    tradingEntities: {
      individual: { ownership: 45, trend: "neutral", amount: 5000000000 },
      foreign: { ownership: 35, trend: "selling", amount: -25000000000 },
      institution: { ownership: 20, trend: "buying", amount: 20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 5000000000, foreign: -25000000000, institution: 20000000000 },
      { date: "2024-11-09", individual: -5000000000, foreign: -20000000000, institution: 18000000000 },
      { date: "2024-11-08", individual: 10000000000, foreign: -15000000000, institution: 15000000000 }
    ],
    insight: "외국인 매도, 기관 매수\n중국 시장 회복 기대"
  },

  // 25. Amorepacific
  {
    id: "090430",
    name: "아모레퍼시픽",
    currentPrice: 138000,
    changeRate: -1.8,
    changeAmount: -2530,
    previousClose: 140530,
    chartData: {
      oneWeek: generateChartData(138000, 7),
      oneMonth: generateChartData(138000, 30),
      threeMonths: generateChartData(138000, 90)
    },
    metrics: [
      {
        icon: "🧴",
        label: "화장품",
        value: "2위",
        description: "설화수, 라네즈 등"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "9조",
        description: "K-뷰티"
      },
      {
        icon: "📉",
        label: "실적",
        value: "회복 기대",
        description: "중국 면세 부진"
      }
    ],
    tradingEntities: {
      individual: { ownership: 52, trend: "selling", amount: -30000000000 },
      foreign: { ownership: 30, trend: "selling", amount: -20000000000 },
      institution: { ownership: 18, trend: "buying", amount: 50000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -30000000000, foreign: -20000000000, institution: 50000000000 },
      { date: "2024-11-09", individual: -25000000000, foreign: -18000000000, institution: 43000000000 },
      { date: "2024-11-08", individual: -20000000000, foreign: -15000000000, institution: 35000000000 }
    ],
    insight: "기관만 매수 중\n저점 매수 시도"
  },

  // 26. Krafton
  {
    id: "259960",
    name: "크래프톤",
    currentPrice: 228000,
    changeRate: 2.8,
    changeAmount: 6210,
    previousClose: 221790,
    chartData: {
      oneWeek: generateChartData(228000, 7),
      oneMonth: generateChartData(228000, 30),
      threeMonths: generateChartData(228000, 90)
    },
    metrics: [
      {
        icon: "🎮",
        label: "배틀그라운드",
        value: "글로벌 히트",
        description: "PUBG 제작사"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "11조",
        description: "게임 대장주"
      },
      {
        icon: "📱",
        label: "신작",
        value: "출시 예정",
        description: "다크앤다커 등"
      }
    ],
    tradingEntities: {
      individual: { ownership: 58, trend: "buying", amount: 60000000000 },
      foreign: { ownership: 28, trend: "buying", amount: 80000000000 },
      institution: { ownership: 14, trend: "neutral", amount: -20000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 60000000000, foreign: 80000000000, institution: -20000000000 },
      { date: "2024-11-09", individual: 50000000000, foreign: 70000000000, institution: -15000000000 },
      { date: "2024-11-08", individual: 40000000000, foreign: 60000000000, institution: -10000000000 }
    ],
    insight: "신작 기대감으로 급등\n개인·외국인 매수"
  },

  // 27. NCSOFT
  {
    id: "036570",
    name: "엔씨소프트",
    currentPrice: 195000,
    changeRate: -2.5,
    changeAmount: -5000,
    previousClose: 200000,
    chartData: {
      oneWeek: generateChartData(195000, 7),
      oneMonth: generateChartData(195000, 30),
      threeMonths: generateChartData(195000, 90)
    },
    metrics: [
      {
        icon: "🎮",
        label: "리니지",
        value: "대표작",
        description: "리니지 시리즈"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "9조",
        description: "게임 업체"
      },
      {
        icon: "📉",
        label: "실적",
        value: "부진",
        description: "신작 부진"
      }
    ],
    tradingEntities: {
      individual: { ownership: 62, trend: "selling", amount: -50000000000 },
      foreign: { ownership: 25, trend: "selling", amount: -30000000000 },
      institution: { ownership: 13, trend: "buying", amount: 80000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: -50000000000, foreign: -30000000000, institution: 80000000000 },
      { date: "2024-11-09", individual: -45000000000, foreign: -25000000000, institution: 70000000000 },
      { date: "2024-11-08", individual: -40000000000, foreign: -20000000000, institution: 60000000000 }
    ],
    insight: "기관만 매수 중\n저점 매수 전략"
  },

  // 28. Netmarble
  {
    id: "251270",
    name: "넷마블",
    currentPrice: 58200,
    changeRate: 1.6,
    changeAmount: 917,
    previousClose: 57283,
    chartData: {
      oneWeek: generateChartData(58200, 7),
      oneMonth: generateChartData(58200, 30),
      threeMonths: generateChartData(58200, 90)
    },
    metrics: [
      {
        icon: "🎮",
        label: "모바일",
        value: "강자",
        description: "리니지2M, 나혼자만"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "2.3조",
        description: "게임 업체"
      },
      {
        icon: "📱",
        label: "신작",
        value: "출시",
        description: "나혼자만레벨업"
      }
    ],
    tradingEntities: {
      individual: { ownership: 68, trend: "buying", amount: 30000000000 },
      foreign: { ownership: 20, trend: "neutral", amount: 5000000000 },
      institution: { ownership: 12, trend: "buying", amount: 25000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 30000000000, foreign: 5000000000, institution: 25000000000 },
      { date: "2024-11-09", individual: 28000000000, foreign: 3000000000, institution: 22000000000 },
      { date: "2024-11-08", individual: 25000000000, foreign: 0, institution: 20000000000 }
    ],
    insight: "나혼자만레벨업 흥행\n개인 매수세 유입"
  },

  // 29. Doosan Enerbility
  {
    id: "034020",
    name: "두산에너빌리티",
    currentPrice: 19800,
    changeRate: 3.1,
    changeAmount: 595,
    previousClose: 19205,
    chartData: {
      oneWeek: generateChartData(19800, 7),
      oneMonth: generateChartData(19800, 30),
      threeMonths: generateChartData(19800, 90)
    },
    metrics: [
      {
        icon: "⚡",
        label: "발전설비",
        value: "세계적",
        description: "발전 설비 제조"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "3조",
        description: "에너지 설비"
      },
      {
        icon: "☢️",
        label: "SMR",
        value: "주목",
        description: "소형 원자로 개발"
      }
    ],
    tradingEntities: {
      individual: { ownership: 70, trend: "buying", amount: 40000000000 },
      foreign: { ownership: 18, trend: "buying", amount: 30000000000 },
      institution: { ownership: 12, trend: "neutral", amount: -10000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 40000000000, foreign: 30000000000, institution: -10000000000 },
      { date: "2024-11-09", individual: 35000000000, foreign: 28000000000, institution: -8000000000 },
      { date: "2024-11-08", individual: 30000000000, foreign: 25000000000, institution: -5000000000 }
    ],
    insight: "SMR 테마로 급등\n개인·외국인 동반 매수"
  },

  // 30. KEPCO (Korea Electric Power)
  {
    id: "015760",
    name: "한국전력",
    currentPrice: 21300,
    changeRate: -1.4,
    changeAmount: -302,
    previousClose: 21602,
    chartData: {
      oneWeek: generateChartData(21300, 7),
      oneMonth: generateChartData(21300, 30),
      threeMonths: generateChartData(21300, 90)
    },
    metrics: [
      {
        icon: "⚡",
        label: "전력",
        value: "독점",
        description: "전국 전력 공급"
      },
      {
        icon: "💰",
        label: "시가총액",
        value: "27조",
        description: "공기업"
      },
      {
        icon: "📊",
        label: "실적",
        value: "개선 중",
        description: "적자 축소"
      }
    ],
    tradingEntities: {
      individual: { ownership: 55, trend: "neutral", amount: 5000000000 },
      foreign: { ownership: 28, trend: "selling", amount: -20000000000 },
      institution: { ownership: 17, trend: "buying", amount: 15000000000 }
    },
    tradingHistory: [
      { date: "2024-11-10", individual: 5000000000, foreign: -20000000000, institution: 15000000000 },
      { date: "2024-11-09", individual: -5000000000, foreign: -18000000000, institution: 13000000000 },
      { date: "2024-11-08", individual: 10000000000, foreign: -15000000000, institution: 10000000000 }
    ],
    insight: "외국인 매도, 기관 매수\n전기료 인상 기대"
  }
];

// Initial daily recommendation
export const initialDailyRecommendation = {
  stockId: "035420",
  reason: "외국인 3일 연속 매수",
  detailReasons: [
    "외국인이 3일간 계속 사들임",
    "최근 AI 서비스 확장 뉴스",
    "거래량이 평소보다 2배 많음"
  ]
};
