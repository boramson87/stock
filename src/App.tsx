/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  LineChart, 
  Sparkles, 
  Search, 
  LayoutDashboard, 
  Menu, 
  X,
  TrendingUp,
  Settings,
  Bell,
  Wallet
} from 'lucide-react';
import { cn } from './lib/utils';

// Components
import MarketDashboard from './components/MarketDashboard';
import DeepAnalysis from './components/DeepAnalysis';
import PortfolioAI from './components/PortfolioAI';
import StockScreener from './components/StockScreener';

type TabType = 'market' | 'analysis' | 'ai' | 'screener';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('market');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navItems = [
    { id: 'market', icon: LayoutDashboard, label: '시장 종합' },
    { id: 'analysis', icon: LineChart, label: '심층 분석' },
    { id: 'ai', icon: Sparkles, label: 'AI 전략' },
    { id: 'screener', icon: Search, label: '스크리너' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F9FB] text-gray-900 font-sans">
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsSettingsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setIsSettingsOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Settings size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">환경 설정 가이드</h3>
                  <p className="text-sm text-gray-500">플랫폼 연결 및 API 설정</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-2">
                    <Sparkles size={16} />
                    Gemini API 설정
                  </h4>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    AI 분석 기능을 사용하려면 Google AI Studio의 <strong>Settings &gt; Secrets</strong> 메뉴에서 <code>GEMINI_API_KEY</code>를 등록해야 합니다.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">설정 방법</div>
                  <ol className="text-sm text-gray-600 space-y-3 list-decimal list-inside">
                    <li>오른쪽 상단의 <strong>'Settings' (톱니바퀴 아이콘)</strong> 클릭</li>
                    <li><strong>'Secrets'</strong> 탭으로 이동</li>
                    <li><strong>'GEMINI_API_KEY'</strong> 변수에 본인의 API 키 입력</li>
                    <li>앱을 새로고침하여 AI 기능을 시작하세요</li>
                  </ol>
                </div>

                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-colors shadow-lg"
                >
                  확인했습니다
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full lg:hidden"
      )}>
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <TrendingUp className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">SmartInvest <span className="text-blue-600">AI</span></h1>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as TabType)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-medium text-sm group",
                activeTab === item.id 
                  ? "bg-blue-50 text-blue-600" 
                  : "text-gray-400 hover:text-gray-900 hover:bg-gray-50"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                activeTab === item.id ? "text-blue-600" : "group-hover:text-gray-900"
              )} />
              {item.label}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="ml-auto w-1.5 h-6 bg-blue-600 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-gray-50">
          <div className="bg-gray-900 rounded-2xl p-4 text-white">
            <div className="text-xs font-bold text-gray-400 uppercase mb-3">Premium Account</div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                <Wallet size={20} />
              </div>
              <div>
                <div className="text-sm font-bold">boram.s</div>
                <div className="text-[10px] text-gray-400">Total: $124,500.00</div>
              </div>
            </div>
            <button className="w-full py-2 bg-blue-600 rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors">
              Upgrade Pro
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        {/* Navbar */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <div className="hidden lg:flex items-center gap-2 text-sm text-gray-400">
              <span>Platform</span>
              <span>/</span>
              <span className="text-gray-900 font-medium capitalize prose-headings:">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all relative">
              <Bell size={20} />
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
            >
              <Settings size={20} />
            </button>
            <div className="h-8 w-[1px] bg-gray-100 mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold leading-tight">김투자 고객님</div>
                <div className="text-[10px] font-bold text-green-500 uppercase">Online</div>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-xl border-2 border-white shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Section */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'market' && <MarketDashboard />}
              {activeTab === 'analysis' && <DeepAnalysis />}
              {activeTab === 'ai' && <PortfolioAI />}
              {activeTab === 'screener' && <StockScreener />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

