export const SECTOR_TRENDS = [
  { name: '반도체', buyVolume: 450, sellVolume: 120, sentiment: 'strong_buy', change: '+3.2%', growth: 12.5 },
  { name: '이차전지', buyVolume: 380, sellVolume: 210, sentiment: 'buy', change: '+1.8%', growth: 8.2 },
  { name: '바이오', buyVolume: 150, sellVolume: 420, sentiment: 'sell', change: '-2.1%', growth: -4.5 },
  { name: '플랫폼/IT', buyVolume: 290, sellVolume: 180, sentiment: 'neutral', change: '+0.5%', growth: 2.1 },
  { name: '금융/지주', buyVolume: 210, sellVolume: 150, sentiment: 'buy', change: '+1.2%', growth: 5.4 },
  { name: '엔터/게임', buyVolume: 90, sellVolume: 310, sentiment: 'strong_sell', change: '-4.8%', growth: -12.0 },
];

export const INVESTOR_TYPES = [
  { type: '외국인', activity: 'net_buy', total: 12400 },
  { type: '기관', activity: 'net_sell', total: -8500 },
  { type: '개인', activity: 'net_buy', total: 3200 },
  { type: '연기금', activity: 'net_buy', total: 4100 },
];

export const FIVE_YEAR_DATA = [
  { year: '2020', revenue: 100, profit: 10, stockPrice: 50 },
  { year: '2021', revenue: 120, profit: 15, stockPrice: 75 },
  { year: '2022', revenue: 110, profit: 12, stockPrice: 60 },
  { year: '2023', revenue: 140, profit: 22, stockPrice: 90 },
  { year: '2024', revenue: 180, profit: 35, stockPrice: 130 },
];

export const BIG_INVESTORS = [
  { name: '블랙록', trend: '매수 우위', focus: 'AI 반도체', remark: '중장기 플랫폼 전략 확대' },
  { name: '국민연금', trend: '중립', focus: '배당주/금융', remark: '포트폴리오 리밸런싱 중' },
  { name: '외국계 IB (JP모건)', trend: '매도 후 관망', focus: '이차전지', remark: '밸류에이션 부담 경계' },
];
