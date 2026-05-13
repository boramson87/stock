import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, RotateCcw, ArrowUpDown, ChevronRight, BarChart2, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';

interface Stock {
  id: string;
  name: string;
  ticker: string;
  revenue: string;
  profit: string;
  pbr: number;
  per: number;
  dividend: string;
  change: string;
}

const MOCK_STOCKS: Stock[] = [
  { id: '1', name: '삼성전자', ticker: '005930', revenue: '302.2조', profit: '43.3조', pbr: 1.2, per: 15.4, dividend: '2.1%', change: '+0.5%' },
  { id: '2', name: 'SK하이닉스', ticker: '000660', revenue: '44.6조', profit: '7.1조', pbr: 1.4, per: 12.8, dividend: '1.2%', change: '+3.2%' },
  { id: '3', name: '현대자동차', ticker: '005380', revenue: '142.5조', profit: '7.9조', pbr: 0.6, per: 6.5, dividend: '4.5%', change: '+1.2%' },
  { id: '4', name: 'NAVER', ticker: '035420', revenue: '8.2조', profit: '1.3조', pbr: 2.1, per: 24.5, dividend: '0.4%', change: '-0.8%' },
  { id: '5', name: 'LG에너지솔루션', ticker: '373220', revenue: '25.6조', profit: '0.9조', pbr: 4.5, per: 85.2, dividend: '0%', change: '-1.5%' },
  { id: '6', name: '기아', ticker: '000270', revenue: '86.5조', profit: '7.2조', pbr: 0.8, per: 5.2, dividend: '5.8%', change: '+2.1%' },
  { id: '7', name: '셀트리온', ticker: '068270', revenue: '2.3조', profit: '0.6조', pbr: 5.2, per: 45.4, dividend: '0.2%', change: '-2.4%' },
];

export default function StockScreener() {
  const [minRevenue, setMinRevenue] = useState<number>(0);
  const [maxPer, setMaxPer] = useState<number>(100);
  const [minDiv, setMinDiv] = useState<number>(0);

  const filteredStocks = MOCK_STOCKS.filter(stock => 
    stock.per <= maxPer && 
    parseFloat(stock.dividend) >= minDiv
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">종목 스크리너</h2>
          <p className="text-gray-500">재무 조건에 맞는 완벽한 투자 종목을 찾아보세요.</p>
        </div>
        <button onClick={() => { setMaxPer(100); setMinDiv(0); }} className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
          <RotateCcw size={20} />
        </button>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Panel */}
        <aside className="w-full lg:w-80 space-y-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm self-start">
          <h3 className="font-bold flex items-center gap-2 mb-2">
            <Filter size={18} className="text-blue-500" />
            검색 필터
          </h3>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <label className="text-gray-600">PER (주가수익비율) 이하</label>
                <span className="font-bold text-blue-600">{maxPer}배</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={maxPer}
                onChange={(e) => setMaxPer(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <label className="text-gray-600">최소 배당수익률</label>
                <span className="font-bold text-green-600">{minDiv}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.1"
                value={minDiv}
                onChange={(e) => setMinDiv(Number(e.target.value))}
                className="w-full accent-green-500"
              />
            </div>

            <div className="pt-4 border-t border-gray-50">
              <div className="text-xs font-bold text-gray-400 uppercase mb-3">인기 조건</div>
              <div className="flex flex-wrap gap-2">
                {['저PER 고배당', '성장형 우량주', '저PBR 가치주'].map(tag => (
                  <button key={tag} className="px-3 py-1.5 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-xs text-gray-600 rounded-lg transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Table */}
        <section className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">종목명</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">매출액</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">PER</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">배당수익률</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">변동</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredStocks.map((stock) => (
                  <motion.tr
                    key={stock.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-blue-50/30 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{stock.name}</div>
                      <div className="text-xs text-mono text-gray-400 tracking-wider">KOSPI {stock.ticker}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium">{stock.revenue}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-blue-600">{stock.per}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-green-600">{stock.dividend}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={cn(
                        "text-sm font-bold",
                        stock.change.startsWith('+') ? "text-red-500" : "text-blue-500"
                      )}>
                        {stock.change}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredStocks.length === 0 && (
            <div className="p-20 text-center text-gray-400 flex flex-col items-center gap-4">
              <Search size={48} className="opacity-20" />
              <p>조건에 일치하는 종목이 없습니다.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
