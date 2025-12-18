
import React, { useState } from 'react';
import { AppTab, RunData, HealthStats } from './types';
import { MOCK_RUNS, MOCK_HEALTH } from './constants';
import StatCard from './components/StatCard';
import { RunTrendChart, HeartRateZones } from './components/Charts';
import AICoach from './components/AICoach';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [runs] = useState<RunData[]>(MOCK_RUNS);
  const [health] = useState<HealthStats>(MOCK_HEALTH);
  const [isSyncing, setIsSyncing] = useState(false);

  const latestRun = runs[0];

  const simulateSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-20">
      {/* Sidebar Desktop */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 w-20 bg-slate-900 border-r border-slate-800 flex-col items-center py-8 space-y-8 z-50">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold mb-8">
          P
        </div>
        {[
          { tab: AppTab.DASHBOARD, icon: 'fa-th-large' },
          { tab: AppTab.HISTORY, icon: 'fa-history' },
          { tab: AppTab.COACH, icon: 'fa-robot' },
          { tab: AppTab.SETTINGS, icon: 'fa-cog' },
        ].map(({ tab, icon }) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-2xl transition-all ${activeTab === tab ? 'text-blue-500' : 'text-slate-600 hover:text-slate-400'}`}
          >
            <i className={`fas ${icon}`}></i>
          </button>
        ))}
      </nav>

      {/* Header */}
      <header className="p-6 md:px-12 md:py-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">你好, 志远</h1>
          <p className="text-slate-400 text-sm">今天适合进行一次中等强度的慢跑。</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={simulateSync}
            disabled={isSyncing}
            className={`glass-card px-4 py-2 rounded-full text-sm flex items-center space-x-2 border-none transition-all ${isSyncing ? 'opacity-50' : 'hover:bg-slate-800'}`}
          >
            <i className={`fas fa-sync-alt ${isSyncing ? 'animate-spin' : ''}`}></i>
            <span>{isSyncing ? '同步中...' : '同步设备'}</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden border-2 border-slate-700">
            <img src="https://picsum.photos/seed/runner/100" alt="Avatar" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 md:px-12 max-w-7xl mx-auto">
        {activeTab === AppTab.DASHBOARD && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Stats */}
            <div className="lg:col-span-2 space-y-8">
              <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="本周跑量" value={18.7} unit="km" icon="fa-running" color="bg-blue-500" />
                <StatCard label="今日步数" value={8432} icon="fa-walking" color="bg-emerald-500" />
                <StatCard label="平均心率" value={62} unit="bpm" icon="fa-heartbeat" color="bg-rose-500" />
                <StatCard label="体能状态" value={82} unit="%" icon="fa-bolt" color="bg-amber-500" />
              </section>

              <section className="glass-card p-6 rounded-3xl">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold text-lg">跑量趋势 (km)</h2>
                  <div className="flex space-x-2">
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded">7天</span>
                    <span className="text-xs text-slate-500 px-2 py-1 rounded">30天</span>
                  </div>
                </div>
                <RunTrendChart data={runs} />
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-6 rounded-3xl">
                  <h3 className="font-bold mb-4 text-sm uppercase text-slate-500">最近一次跑步</h3>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-4xl font-black">{latestRun.distance}</p>
                      <p className="text-xs text-slate-400">公里 • {latestRun.pace} /km</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">{Math.floor(latestRun.duration / 60)}' {latestRun.duration % 60}"</p>
                      <p className="text-xs text-slate-400">总时长</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase">平均心率</p>
                      <p className="font-bold">{latestRun.avgHeartRate} bpm</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase">总步数</p>
                      <p className="font-bold">{latestRun.steps}</p>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-3xl">
                  <h3 className="font-bold mb-4 text-sm uppercase text-slate-500">心率区间分布</h3>
                  <HeartRateZones avg={latestRun.avgHeartRate} />
                </div>
              </section>
            </div>

            {/* Right Column - AI Insights Preview */}
            <div className="space-y-8">
              <div className="glass-card p-6 rounded-3xl border-blue-500 border-opacity-30">
                <div className="flex items-center space-x-2 mb-4">
                  <i className="fas fa-magic text-blue-400"></i>
                  <h2 className="font-bold">AI 每日简报</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  你最近一周的平均步频从 168 提高到了 174，这是一个非常正向的信号。
                  建议明天的跑步中尝试加入 4 组 100 米的冲刺练习。
                </p>
                <button 
                  onClick={() => setActiveTab(AppTab.COACH)}
                  className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-sm font-bold shadow-lg shadow-blue-900/20"
                >
                  查看完整建议
                </button>
              </div>

              <div className="glass-card p-6 rounded-3xl">
                <h3 className="font-bold mb-4 text-sm uppercase text-slate-500">健康指标</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">恢复状态</span>
                      <span className="text-emerald-400">优秀 (82%)</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[82%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">睡眠质量</span>
                      <span className="text-blue-400">良好 (7.2h)</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[72%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">压力指数</span>
                      <span className="text-amber-400">中等 (35)</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-[35%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === AppTab.COACH && (
          <AICoach runs={runs} health={health} />
        )}

        {activeTab === AppTab.HISTORY && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-6">跑步历史</h2>
            {runs.map(run => (
              <div key={run.id} className="glass-card p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-blue-500">
                    <i className="fas fa-running"></i>
                  </div>
                  <div>
                    <p className="font-bold">{run.distance} km</p>
                    <p className="text-xs text-slate-400">{new Date(run.date).toLocaleDateString()} • {run.pace}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{run.avgHeartRate} bpm</p>
                  <p className="text-xs text-slate-500">{run.calories} kcal</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === AppTab.SETTINGS && (
          <div className="glass-card p-8 rounded-3xl max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-8">账户与设备设置</h2>
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-red-500">
                    <i className="fab fa-huawei"></i>
                  </div>
                  <div>
                    <p className="font-bold text-sm">华为运动健康</p>
                    <p className="text-xs text-slate-500">已连接: HUAWEI WATCH GT 4</p>
                  </div>
                </div>
                <button className="text-xs text-red-500 font-bold">断开连接</button>
              </div>
              
              <div className="pt-6 border-t border-slate-800">
                <h3 className="text-sm font-bold mb-4">个人资料</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 uppercase font-bold">体重 (kg)</label>
                    <input type="number" defaultValue={72} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 uppercase font-bold">身高 (cm)</label>
                    <input type="number" defaultValue={178} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-sm" />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800">
                <h3 className="text-sm font-bold mb-4">隐私设置</h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-300">匿名数据共享以优化 AI 建议</p>
                  <div className="w-10 h-6 bg-blue-600 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-slate-800 flex justify-around items-center py-4 z-50">
        {[
          { tab: AppTab.DASHBOARD, icon: 'fa-th-large' },
          { tab: AppTab.HISTORY, icon: 'fa-history' },
          { tab: AppTab.COACH, icon: 'fa-robot' },
          { tab: AppTab.SETTINGS, icon: 'fa-cog' },
        ].map(({ tab, icon }) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-xl transition-all ${activeTab === tab ? 'text-blue-500' : 'text-slate-600'}`}
          >
            <i className={`fas ${icon}`}></i>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
