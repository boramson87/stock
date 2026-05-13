import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Users, Globe, BarChart3, ArrowRight, RefreshCw, Loader2 } from 'lucide-react';
import { SECTOR_TRENDS, BIG_INVESTORS } from '../constants';
import { getMarketSentiment } from '../services/gemini';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

export default function MarketDashboard() {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAiSummary = async () => {
    setLoading(true);
    try {
      const result = await getMarketSentiment();
      setAiSummary(result);
    } catch (error) {
      setAiSummary("시장 데이터를 분석하는 도중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">시장 종합 현황</h2>
        <p className="text-gray-500">주요 섹터 및 거대 투자자들의 실시간 동향을 분석합니다.</p>
      </header>

      {/* ... previous grid sections ... */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Trends (Copy existing logic) */}
        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              섹터별 매매 동향
            </h3>
            <span className="text-xs text-gray-400">최근 7일 기준</span>
          </div>
          
          <div className="space-y-4">
            {SECTOR_TRENDS.slice(0, 5).map((sector, index) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    sector.sentiment === 'strong_buy' ? "bg-red-50 text-red-500" :
                    sector.sentiment === 'buy' ? "bg-orange-50 text-orange-500" :
                    sector.sentiment === 'sell' ? "bg-blue-50 text-blue-500" :
                    "bg-gray-100 text-gray-500"
                  )}>
                    {sector.change.startsWith('+') ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  </div>
                  <div>
                    <div className="font-medium">{sector.name}</div>
                    <div className="text-xs text-gray-400">매수 {sector.buyVolume} / 매도 {sector.sellVolume}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={cn(
                    "font-bold",
                    sector.change.startsWith('+') ? "text-red-500" : "text-blue-500"
                  )}>
                    {sector.change}
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider">{sector.sentiment.replace('_', ' ')}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Whale Movements (Copy existing logic) */}
        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-500" />
              거대 투자자 (Whales) 움직임
            </h3>
            <span className="text-xs text-gray-400">기관/외인 주요 공시</span>
          </div>

          <div className="space-y-4">
            {BIG_INVESTORS.map((whale, index) => (
              <motion.div
                key={whale.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 rounded-xl border border-gray-50 bg-gray-50/30"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-gray-800">{whale.name}</div>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    whale.trend.includes('매수') ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                  )}>
                    {whale.trend}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-1">
                  집중 섹터: <span className="font-medium text-gray-900">{whale.focus}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed italic">
                  "{whale.remark}"
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Global Market Status Summary */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl text-white shadow-xl">
        <div className="max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Globe className="w-6 h-6" />
              AI 시장 실시간 브리핑
            </h3>
            <button 
              onClick={fetchAiSummary}
              disabled={loading}
              className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="prose prose-invert max-w-none prose-p:text-blue-50 prose-p:leading-relaxed prose-strong:text-white">
            {aiSummary ? (
              <ReactMarkdown>{aiSummary}</ReactMarkdown>
            ) : (
              <p>현재 글로벌 증시는 금리 인하 기대감과 인공지능 관련 섹터의 강력한 실적을 바탕으로 매수 우위가 이어지고 있습니다. 버튼을 눌러 AI의 실시간 상세 브리핑을 확인하세요.</p>
            )}
          </div>
          
          {!aiSummary && !loading && (
            <button 
              onClick={fetchAiSummary} 
              className="mt-6 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 backdrop-blur-sm"
            >
              AI 상세 리포트 생성
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
