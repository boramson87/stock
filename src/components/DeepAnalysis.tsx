import { useState } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Search, Info, PieChart, LineChart as LineChartIcon } from 'lucide-react';
import { FIVE_YEAR_DATA, INVESTOR_TYPES } from '../constants';
import { cn } from '../lib/utils';

export default function DeepAnalysis() {
  const [searchTerm, setSearchTerm] = useState('삼성전자');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">심층 데이터 분석</h2>
          <p className="text-gray-500">기업 재무 추이와 투자자별 수급 강도를 분석합니다.</p>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
            placeholder="종목 또는 섹터 검색..."
          />
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* 5-Year Financial vs Price Trend */}
        <section className="xl:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <LineChartIcon className="w-5 h-5 text-blue-500" />
              최근 5개년 매출/순익 vs 주가 추이
            </h3>
            <div className="flex gap-2">
               <span className="flex items-center gap-1 text-xs text-gray-400 capitalize">
                <div className="w-2 h-2 rounded-full bg-blue-500" /> 주가
               </span>
               <span className="flex items-center gap-1 text-xs text-gray-400 capitalize">
                <div className="w-2 h-2 rounded-full bg-gray-300" /> 매출
               </span>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={FIVE_YEAR_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" align="right" height={36} />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#94a3b8" strokeWidth={2} name="매출액" dot={{ r: 4 }} />
                <Line yAxisId="left" type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} name="순이익" dot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="stockPrice" stroke="#3b82f6" strokeWidth={4} name="주가" dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 flex items-start gap-3 bg-blue-50/50 p-4 rounded-xl text-blue-700 text-sm">
            <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>상기 데이터는 연간 보고서를 기반으로 합니다. 2024년은 컨센서스(예상치)가 포함되어 있습니다. 매출액과 순이익 단위는 억원이며, 주가는 연말 종가 기준입니다.</p>
          </div>
        </section>

        {/* Investor Type Analysis */}
        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold">투자자별 매매 비중</h3>
          </div>

          <div className="h-[250px] w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INVESTOR_TYPES} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar 
                  dataKey="total" 
                  fill="#3b82f6" 
                  radius={[0, 4, 4, 0]}
                  label={{ position: 'right', fontSize: 10 }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-4">
            {INVESTOR_TYPES.map((inv) => (
              <div key={inv.type} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">{inv.type}</span>
                <span className={cn(
                  "text-sm font-bold",
                  inv.activity === 'net_buy' ? "text-red-500" : "text-blue-500"
                )}>
                  {inv.total > 0 ? '+' : ''}{inv.total.toLocaleString()} 억
                </span>
              </div>
            ))}
          </div>

          <button className="mt-8 w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors shadow-lg">
            섹터 전체 수급 분석 리포트
          </button>
        </section>
      </div>
    </div>
  );
}
