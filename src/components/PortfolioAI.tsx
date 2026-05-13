import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calculator, History, Send, BrainCircuit, Loader2, DollarSign, Briefcase } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getPortfolioStrategy } from '../services/gemini';
import { cn } from '../lib/utils';

export default function PortfolioAI() {
  const [ticker, setTicker] = useState('AAPL');
  const [avgPrice, setAvgPrice] = useState<number>(150);
  const [quantity, setQuantity] = useState<number>(100);
  const [currentPrice, setCurrentPrice] = useState<number>(185.32);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const result = await getPortfolioStrategy(avgPrice, quantity, currentPrice, ticker);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("분석 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} />
          AI Strategy Engine
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">AI 맞춤형 투자 분석</h2>
        <p className="text-gray-500">보유 종목의 상태를 분석하고 정교한 분할 매매 타이밍을 제안합니다.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <section className="lg:col-span-1 bg-white p-6 rounded-3xl border border-gray-100 shadow-xl self-start sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-gray-400" />
            <h3 className="font-bold">포트폴리오 입력</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">티커/종목명</label>
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">평균 단가</label>
                <input
                  type="number"
                  value={avgPrice}
                  onChange={(e) => setAvgPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">보유 수량</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">현재 주가 (추정)</label>
              <input
                type="number"
                value={currentPrice}
                onChange={(e) => setCurrentPrice(Number(e.target.value))}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
              AI 분석 시작하기
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
            <div className="p-3 bg-green-50 rounded-2xl">
              <div className="text-[10px] font-bold text-green-600 uppercase mb-1">수익금</div>
              <div className="text-lg font-extrabold text-green-700">
                +${((currentPrice - avgPrice) * quantity).toLocaleString()}
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-2xl">
              <div className="text-[10px] font-bold text-blue-600 uppercase mb-1">수익률</div>
              <div className="text-lg font-extrabold text-blue-700">
                {(((currentPrice - avgPrice) / avgPrice) * 100).toFixed(2)}%
              </div>
            </div>
          </div>
        </section>

        {/* AI Response Area */}
        <section className="lg:col-span-2 min-h-[600px] flex flex-col">
          <div className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <Send size={18} className="text-blue-500" />
                AI 분석 리포트
              </div>
              <span className="text-xs text-gray-400">Powered by Gemini 3.0</span>
            </div>

            <div className="flex-1 p-8 overflow-y-auto">
              <AnimatePresence mode="wait">
                {!analysis && !loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center">
                      <Briefcase size={40} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">보유 종목을 입력해주세요</h4>
                      <p className="text-gray-400 max-w-xs">평단가와 수량을 입력하면 AI가 최적의 매매 시나리오를 분석해드립니다.</p>
                    </div>
                  </motion.div>
                )}

                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center gap-4"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin" />
                      <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500 w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-gray-800">시장 데이터를 수집하고 있습니다...</p>
                      <p className="text-xs text-gray-400">잠시만 기다려주세요</p>
                    </div>
                  </motion.div>
                )}

                {analysis && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="prose prose-blue max-w-none prose-p:text-gray-600 prose-headings:text-gray-900 prose-strong:text-blue-600"
                  >
                    <ReactMarkdown>{analysis}</ReactMarkdown>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
