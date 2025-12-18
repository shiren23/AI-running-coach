
import React, { useState, useEffect } from 'react';
import { analyzeRunData, getCoachChat } from '../services/geminiService';
import { RunData, HealthStats, AIAnalysis } from '../types';

interface AICoachProps {
  runs: RunData[];
  health: HealthStats;
}

const AICoach: React.FC<AICoachProps> = ({ runs, health }) => {
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'coach', text: string }[]>([
    { role: 'coach', text: '你好！我是你的PulseAI教练。根据你最近的数据，我发现你的耐力有所提升，但最近心率波动较大。有什么我可以帮你的吗？' }
  ]);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const res = await analyzeRunData(runs, health);
      setAnalysis(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const currentMessages = [...messages, { role: 'user' as const, text: userMsg }];
    setMessages(currentMessages);
    setChatInput('');

    try {
      const response = await getCoachChat(currentMessages, userMsg);
      setMessages(prev => [...prev, { role: 'coach', text: response || '教练正在思考...' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'coach', text: '抱歉，网络连接出了一点问题。' }]);
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Analysis Summary */}
      <div className="glass-card p-6 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <i className="fas fa-robot text-6xl"></i>
        </div>
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <span className="bg-blue-500 w-2 h-6 rounded-full mr-3"></span>
          AI 深度分析
        </h2>

        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
            <div className="h-4 bg-slate-700 rounded w-1/2"></div>
            <div className="h-32 bg-slate-700 rounded w-full"></div>
          </div>
        ) : analysis ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-blue-400 text-sm font-semibold mb-1">训练总结</h3>
                <p className="text-slate-200 text-sm leading-relaxed">{analysis.summary}</p>
              </div>
              <div>
                <h3 className="text-emerald-400 text-sm font-semibold mb-1">体能影响</h3>
                <p className="text-slate-200 text-sm leading-relaxed">{analysis.trainingEffect}</p>
              </div>
              <div className="bg-slate-800 bg-opacity-50 p-3 rounded-xl border border-slate-700">
                <h3 className="text-amber-400 text-sm font-semibold mb-1 flex items-center">
                  <i className="fas fa-exclamation-triangle mr-2"></i> 潜在风险
                </h3>
                <ul className="list-disc list-inside text-xs text-slate-300">
                  {analysis.potentialRisks.map((risk, i) => <li key={i}>{risk}</li>)}
                </ul>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-600 bg-opacity-10 p-4 rounded-2xl border border-blue-500 border-opacity-20">
                <h3 className="text-blue-400 text-sm font-semibold mb-2">恢复建议</h3>
                <p className="text-slate-200 text-sm">{analysis.recoverySuggestion}</p>
              </div>
              <div className="bg-indigo-600 bg-opacity-10 p-4 rounded-2xl border border-indigo-500 border-opacity-20">
                <h3 className="text-indigo-400 text-sm font-semibold mb-2">下次计划</h3>
                <p className="text-slate-200 text-sm font-medium">{analysis.nextWorkoutPlan}</p>
              </div>
            </div>
          </div>
        ) : (
          <button onClick={runAnalysis} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm transition-all">
            开始 AI 诊断
          </button>
        )}
      </div>

      {/* Coach Chat */}
      <div className="glass-card rounded-3xl overflow-hidden h-[500px] flex flex-col">
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center mr-3">
              <i className="fas fa-user-tie text-white"></i>
            </div>
            <div>
              <p className="font-bold text-sm">PulseAI 教练</p>
              <p className="text-xs text-emerald-400">● 在线咨询中</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-700 text-slate-200 rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendMessage} className="p-4 bg-slate-800 border-t border-slate-700 flex space-x-2">
          <input 
            type="text" 
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="询问关于心率、配速或训练的问题..." 
            className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all">
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AICoach;
