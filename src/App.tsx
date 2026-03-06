/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { chatAPI, projectAPI, analyticsAPI, insightsAPI, userAPI } from './lib/api';
import type { Project, ChatMessage as ChatMessageType, Analytics as AnalyticsType, Insight } from './lib/supabase';
import { 
  Home, 
  MessageSquare, 
  Plus, 
  BarChart2, 
  User, 
  Search, 
  Bell, 
  ChevronRight, 
  Lightbulb, 
  Edit3, 
  Image as ImageIcon, 
  TrendingUp,
  Send,
  MoreHorizontal,
  ArrowLeft,
  Share2,
  Clock,
  Tag,
  Rocket,
  RefreshCw,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const BottomNav = ({ activeTab, setActiveTab, onCreateClick }: { activeTab: string, setActiveTab: (tab: string) => void, onCreateClick: () => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'chat', icon: MessageSquare, label: '聊天' },
    { id: 'create', icon: Plus, label: '', isSpecial: true },
    { id: 'analysis', icon: BarChart2, label: '洞察' },
    { id: 'profile', icon: User, label: '我的' },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-6 pb-8 pt-3 flex justify-between items-center z-50">
      {tabs.map((tab) => {
        if (tab.isSpecial) {
          return (
            <button
              key={tab.id}
              className="relative -mt-12 flex size-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-200 border-4 border-white transition-transform active:scale-95 hover:scale-105"
              onClick={onCreateClick}
            >
              <tab.icon size={28} />
            </button>
          );
        }
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <tab.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-70'}`}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const CreateModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[3rem] p-8 z-[70] shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">开始创作</h3>
              <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-400">
                <Plus className="rotate-45" size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: '写脚本', icon: Edit3, color: 'bg-blue-50 text-blue-600' },
                { label: '画封面', icon: ImageIcon, color: 'bg-purple-50 text-purple-600' },
                { label: '找灵感', icon: Lightbulb, color: 'bg-orange-50 text-orange-600' },
                { label: '看趋势', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
              ].map((item, i) => (
                <button key={i} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                  <div className={`size-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Pages ---

const ConsolePage = ({ onViewAllClick, showToast }: { onViewAllClick: () => void, showToast: (msg: string) => void }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [userId] = useState('00000000-0000-0000-0000-000000000001'); // Demo user ID

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await projectAPI.getProjects(userId);
      setProjects(data.slice(0, 2)); // Show only recent 2 projects
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="pb-32" // Increased padding to ensure content is not hidden
    >
      {/* Header */}
      <div className="flex items-center p-6 pb-2 justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-indigo-100 border border-indigo-200 overflow-hidden cursor-pointer" onClick={() => showToast('个人资料即将上线')}>
            <img 
              src="https://picsum.photos/seed/avatar/100/100" 
              alt="Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">欢迎回来,</p>
            <h2 className="text-slate-900 text-lg font-bold leading-tight">Alex Rivera</h2>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 active:scale-90 transition-transform" onClick={() => showToast('暂无新通知')}>
          <Bell size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-6 py-4">
        <div className="flex w-full items-center rounded-2xl h-14 bg-white shadow-sm border border-slate-100 px-4 gap-3 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <Search size={20} className="text-indigo-600" />
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 text-base" 
            placeholder="让 AI 帮你写一段脚本..."
          />
          <button className="bg-indigo-600 text-white p-2 rounded-xl active:scale-95 transition-transform" onClick={() => showToast('搜索功能开发中')}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* AI Studio Grid */}
      <div className="px-6 py-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-slate-900 text-lg font-bold">AI 工作室</h3>
          <button 
            onClick={onViewAllClick}
            className="text-indigo-600 text-sm font-semibold hover:bg-indigo-50 px-2 py-1 rounded-lg transition-colors"
          >
            查看全部
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: '话题生成器', desc: '热门垂直领域创意', icon: Lightbulb, color: 'text-blue-600', bg: 'bg-blue-50' },
            { title: '内容创作', desc: '脚本与文案生成', icon: Edit3, color: 'text-purple-600', bg: 'bg-purple-50' },
            { title: '封面设计', desc: 'AI 缩略图生成', icon: ImageIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
            { title: '数据分析', desc: '账号增长洞察', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          ].map((item, i) => (
            <div 
              key={i} 
              onClick={onViewAllClick}
              className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className={`size-10 rounded-xl ${item.bg} flex items-center justify-center ${item.color}`}>
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-slate-900 font-bold text-sm">{item.title}</p>
                <p className="text-slate-500 text-xs mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Suggestions */}
      <div className="py-6">
        <div className="px-6 flex items-center justify-between mb-4">
          <h3 className="text-slate-900 text-lg font-bold">内容建议</h3>
          <span className="bg-indigo-100 text-indigo-600 text-[10px] font-bold uppercase px-2 py-1 rounded-full">新内容</span>
        </div>
        <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar pb-2">
          <div className="min-w-[260px] bg-slate-900 rounded-2xl p-5 flex flex-col justify-between h-40 relative overflow-hidden shadow-lg cursor-pointer active:scale-95 transition-transform" onClick={() => showToast('正在生成草稿...')}>
            <div className="z-10">
              <span className="text-white/60 text-[10px] font-medium uppercase tracking-wider">热门话题</span>
              <p className="text-white font-bold text-lg mt-1 leading-tight">2024年 AI 在创意艺术领域的未来</p>
            </div>
            <button className="z-10 self-start bg-white/20 backdrop-blur-md text-white text-xs px-4 py-2 rounded-xl border border-white/10 font-medium">生成草稿</button>
            <div className="absolute -right-4 -bottom-4 size-32 bg-indigo-500/30 blur-3xl rounded-full"></div>
          </div>
          <div className="min-w-[260px] bg-white rounded-2xl p-5 flex flex-col justify-between h-40 border border-slate-200 shadow-sm cursor-pointer active:scale-95 transition-transform" onClick={() => showToast('金句已复制')}>
            <div>
              <span className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">爆款黄金句</span>
              <p className="text-slate-900 font-bold text-lg mt-1 leading-tight">“为什么我决定辞去朝九晚五，靠一台电脑...”</p>
            </div>
            <button className="self-start bg-indigo-600 text-white text-xs px-4 py-2 rounded-xl font-medium shadow-md shadow-indigo-100">复制金句</button>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="px-6 pb-4">
        <h3 className="text-slate-900 text-lg font-bold mb-4">最近项目</h3>
        <div className="space-y-3">
          {projects.length > 0 ? projects.map((project) => (
            <div key={project.id} className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-[0.98]" onClick={() => showToast(`打开项目: ${project.title}`)}>
              <div className="size-14 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden">
                <img src={project.thumbnail_url || 'https://picsum.photos/seed/default/100/100'} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">{project.title}</p>
                <p className="text-[11px] text-slate-500">{new Date(project.updated_at).toLocaleDateString('zh-CN')}</p>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </div>
          )) : (
            <p className="text-slate-400 text-sm text-center py-4">暂无项目</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ChatPage = () => {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Array<{ role: string; content: string; suggestions?: string[] }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userId] = useState('00000000-0000-0000-0000-000000000001'); // Demo user ID

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load chat history on mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  // Auto scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const history = await chatAPI.getMessages(userId);
      setMessages(history.map(msg => ({
        role: msg.role,
        content: msg.content,
        suggestions: msg.suggestions || undefined
      })));
    } catch (error) {
      console.error('Failed to load chat history:', error);
      // Fallback to default messages
      setMessages([
        { role: 'ai', content: '你好！我是你的成长AI助手。今天你想创作什么内容？' }
      ]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText;
    setInputText('');
    setIsLoading(true);

    // Add user message to UI immediately
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    try {
      // Generate AI response and save to database
      const aiResponse = await chatAPI.generateAIResponse(userMessage, userId);
      
      // Add AI response to UI
      setMessages(prev => [...prev, {
        role: 'ai',
        content: aiResponse.content,
        suggestions: aiResponse.suggestions || undefined
      }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      // Fallback response
      setMessages(prev => [...prev, {
        role: 'ai',
        content: `收到！关于"${userMessage}"，我正在为您生成更多创意建议...`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full bg-slate-50"
    >
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-white/80 backdrop-blur-md px-4 py-4 border-b border-slate-200/50">
        <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft size={20} className="text-slate-700" />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-base font-bold text-slate-900">成长AI</h1>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">在线</span>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
          <MoreHorizontal size={20} className="text-slate-700" />
        </button>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 pb-48">
        {messages.map((msg, i) => (
          <div key={i} className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'ai' && (
              <div className="size-8 shrink-0 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200">
                <Rocket size={14} className="text-indigo-600" />
              </div>
            )}
            <div className={`flex flex-col gap-1.5 ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[85%]`}>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                {msg.role === 'ai' ? '成长AI' : '你'}
              </p>
              <div className={`rounded-2xl px-4 py-3 shadow-sm ${
                msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
                {msg.suggestions && (
                  <div className="mt-4 space-y-2">
                    {msg.suggestions.map((s, si) => (
                      <div key={si} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-sm font-bold text-slate-900">{s}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {msg.role === 'user' && (
              <div className="size-8 shrink-0 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://picsum.photos/seed/user/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 justify-center pt-2">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-indigo-600 border border-indigo-100 shadow-sm text-sm font-bold hover:bg-indigo-50 transition-colors">
            <RefreshCw size={16} />
            生成更多
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-700 border border-slate-200 shadow-sm text-sm font-bold hover:bg-slate-50 transition-colors">
            <Settings size={16} />
            优化
          </button>
        </div>
      </div>

      {/* Input Bar - Now absolute to the container */}
      <div className="absolute bottom-24 left-0 right-0 px-4 py-4 z-40">
        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xl">
          <button className="flex size-10 items-center justify-center text-slate-400 hover:text-indigo-600">
            <Plus size={24} />
          </button>
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-slate-900 placeholder:text-slate-400" 
            placeholder="向成长AI提问..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button 
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className={`flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 transition-opacity ${!inputText.trim() ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const AnalysisPage = ({ showToast }: { showToast: (msg: string) => void }) => {
  const [subTab, setSubTab] = useState('overview');
  const [analytics, setAnalytics] = useState<AnalyticsType[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [userId] = useState('00000000-0000-0000-0000-000000000001'); // Demo user ID

  useEffect(() => {
    loadAnalytics();
    loadInsights();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await analyticsAPI.getAnalytics(userId);
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  };

  const loadInsights = async () => {
    try {
      const data = await insightsAPI.getInsights(userId);
      setInsights(data);
    } catch (error) {
      console.error('Failed to load insights:', error);
    }
  };

  const getMetricValue = (type: string) => {
    const metric = analytics.find(a => a.metric_type === type);
    return metric ? {
      value: metric.value,
      change: metric.change_percentage
    } : { value: 0, change: 0 };
  };

  const getChartData = () => {
    switch (subTab) {
      case 'engagement':
        return {
          path: "M0,100 Q50,120 100,80 T200,90 T300,40 T400,60",
          color: "#8b5cf6", // Purple
          gradient: "chartGradientPurple",
          dot: { x: 300, y: 40 }
        };
      case 'reach':
        return {
          path: "M0,140 Q60,130 120,100 T240,80 T360,40 T400,20",
          color: "#3b82f6", // Blue
          gradient: "chartGradientBlue",
          dot: { x: 360, y: 40 }
        };
      default:
        return {
          path: "M0,120 Q50,110 80,60 T160,70 T240,30 T320,50 T400,10",
          color: "#4b2bee", // Indigo
          gradient: "chartGradientIndigo",
          dot: { x: 240, y: 30 }
        };
    }
  };

  const chart = getChartData();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      className="pb-32 bg-slate-50"
    >
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md px-6 pt-12 pb-4">
        <div className="flex items-center justify-between mb-6">
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 active:scale-90 transition-transform" onClick={() => showToast('返回首页')}>
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">AI 洞察</h1>
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 active:scale-90 transition-transform" onClick={() => showToast('分享洞察报告')}>
            <Share2 size={20} className="text-slate-600" />
          </button>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
          {[
            { id: 'overview', label: '概览' },
            { id: 'engagement', label: '互动' },
            { id: 'reach', label: '触达' },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
                subTab === tab.id 
                ? 'bg-white shadow-sm text-indigo-600' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="px-6 space-y-6 mt-4">
        {/* Main Chart Card */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-slate-500 text-sm font-medium">
                {subTab === 'overview' ? '增长指标' : subTab === 'engagement' ? '互动总数' : '触达人数'}
              </p>
              <h2 className="text-3xl font-bold mt-1">
                {subTab === 'overview' ? '+24.8%' : subTab === 'engagement' ? '4.2K' : '12.5K'}
              </h2>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp size={14} className="text-emerald-500" />
                <span className="text-emerald-500 text-xs font-bold">
                  较上月增长 {subTab === 'overview' ? '12.5%' : subTab === 'engagement' ? '8.4%' : '15.2%'}
                </span>
              </div>
            </div>
            <div className={`p-3 rounded-full cursor-pointer active:scale-90 transition-transform ${
              subTab === 'overview' ? 'bg-indigo-50 text-indigo-600' : 
              subTab === 'engagement' ? 'bg-purple-50 text-purple-600' : 
              'bg-blue-50 text-blue-600'
            }`} onClick={() => showToast('查看详细增长报告')}>
              <Rocket size={20} />
            </div>
          </div>
          
          <div className="h-44 w-full relative mt-4">
            <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradientIndigo" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4b2bee" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#4b2bee" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="chartGradientPurple" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="chartGradientBlue" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                d={chart.path + " L400,150 L0,150 Z"} 
                fill={`url(#${chart.gradient})`} 
              />
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                d={chart.path} 
                fill="none" 
                stroke={chart.color} 
                strokeWidth="4" 
                strokeLinecap="round" 
              />
              <motion.circle 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                cx={chart.dot.x} cy={chart.dot.y} r="6" fill={chart.color} stroke="white" strokeWidth="2" 
              />
            </svg>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>第 1 周</span>
              <span>第 2 周</span>
              <span>第 3 周</span>
              <span>第 4 周</span>
            </div>
          </div>
        </section>

        {/* Reach & Engagement Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-purple-50 p-5 rounded-3xl border border-purple-100 cursor-pointer active:scale-95 transition-transform" onClick={() => showToast('查看互动详情')}>
            <p className="text-slate-600 text-xs font-bold mb-1">总触达</p>
            <p className="text-2xl font-black text-slate-900">12.5K</p>
            <div className="flex items-center gap-1 mt-2 text-emerald-600">
              <TrendingUp size={12} />
              <span className="text-[10px] font-bold">15.2%</span>
            </div>
          </div>
          <div className="bg-blue-50 p-5 rounded-3xl border border-blue-100 cursor-pointer active:scale-95 transition-transform" onClick={() => showToast('查看触达详情')}>
            <p className="text-slate-600 text-xs font-bold mb-1">互动率</p>
            <p className="text-2xl font-black text-slate-900">8.4%</p>
            <div className="flex items-center gap-1 mt-2 text-emerald-600">
              <TrendingUp size={12} />
              <span className="text-[10px] font-bold">2.1%</span>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900">
            <Lightbulb size={20} className="text-indigo-600" />
            AI 智能洞察
          </h3>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-all" onClick={() => showToast('正在优化发布计划')}>
            <div className="size-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 text-orange-500">
              <Clock size={24} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900">最佳发布时间</p>
              <p className="text-xs text-slate-500">周二晚上 6:00 (EST) 是您的互动高峰期。</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 cursor-pointer active:scale-[0.98] transition-all" onClick={() => showToast('标签分析已更新')}>
            <div className="flex items-center gap-4 mb-3">
              <div className="size-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-500">
                <Tag size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">表现最佳的标签</p>
                <p className="text-xs text-slate-500">AI 相关内容使触达提升了 40%。</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pl-16">
              {['#创意AI', '#增长思维', '#创作者'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-50 rounded-full text-[10px] font-bold text-indigo-600 border border-indigo-50">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-indigo-600 p-6 rounded-3xl relative overflow-hidden shadow-xl shadow-indigo-200 cursor-pointer active:scale-[0.98] transition-all" onClick={() => showToast('正在加载内容计划')}>
            <div className="relative z-10">
              <h4 className="text-white font-bold text-lg mb-2">准备好迎接新突破了吗？</h4>
              <p className="text-white/80 text-xs mb-5 max-w-[200px] leading-relaxed">我们的 AI 建议本周再制作 3 组轮播图以提升留存率。</p>
              <button className="bg-white text-indigo-600 px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg">查看内容计划</button>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-10">
              <Rocket size={140} className="text-white transform rotate-12" />
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

const ProfilePage = ({ showToast }: { showToast: (msg: string) => void }) => {
  const menuItems = [
    { icon: ImageIcon, label: '我的灵感库', count: '24' },
    { icon: Settings, label: 'AI 偏好设置', count: null },
    { icon: User, label: '账户与安全', count: null },
    { icon: Share2, label: '邀请好友', count: '奖励' },
    { icon: Clock, label: '帮助与支持', count: null },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-32 bg-slate-50 min-h-full relative"
    >
      {/* Header */}
      <div className="bg-white px-6 pt-16 pb-8 rounded-b-[3rem] shadow-sm">
        <div className="flex flex-col items-center">
          <div className="size-24 rounded-full border-4 border-indigo-50 p-1 mb-4 relative group cursor-pointer" onClick={() => showToast('更换头像功能即将上线')}>
            <img 
              src="https://picsum.photos/seed/avatar/200/200" 
              alt="Profile" 
              className="w-full h-full object-cover rounded-full transition-opacity group-hover:opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Edit3 size={20} className="text-white drop-shadow-md" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Alex Rivera</h2>
          <p className="text-indigo-600 text-sm font-medium mt-1">高级内容创作者</p>
          <p className="text-slate-400 text-xs mt-2 text-center max-w-[240px]">
            用 AI 赋能创意，探索数字艺术的无限可能。
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { label: '项目', value: '128' },
            { label: 'AI 交互', value: '2.4k' },
            { label: '影响力', value: '92' },
          ].map((stat, i) => (
            <div key={i} className="text-center cursor-pointer active:scale-95 transition-transform" onClick={() => showToast(`查看${stat.label}详情`)}>
              <p className="text-lg font-bold text-slate-900">{stat.value}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 mt-6 space-y-6">
        {/* Subscription Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-5 rounded-3xl shadow-lg shadow-indigo-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
              <Rocket size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Pro 会员计划</p>
              <p className="text-white/70 text-[10px]">解锁无限 AI 创作额度</p>
            </div>
          </div>
          <button 
            onClick={() => showToast('正在前往订阅管理...')}
            className="bg-white text-indigo-600 px-4 py-2 rounded-xl text-xs font-bold active:scale-95 transition-transform"
          >
            管理
          </button>
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          {menuItems.map((item, i) => (
            <button 
              key={i} 
              onClick={() => showToast(`${item.label}功能开发中`)}
              className={`w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors active:bg-slate-100 ${i !== menuItems.length - 1 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="text-slate-400">
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-bold text-slate-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count && (
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.count}
                  </span>
                )}
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button 
          onClick={() => showToast('已安全退出登录')}
          className="w-full py-4 text-rose-500 font-bold text-sm hover:bg-rose-50 rounded-2xl transition-colors active:bg-rose-100"
        >
          退出登录
        </button>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <ConsolePage onViewAllClick={() => setIsCreateOpen(true)} showToast={showToast} />;
      case 'chat': return <ChatPage />;
      case 'analysis': return <AnalysisPage showToast={showToast} />;
      case 'profile': return <ProfilePage showToast={showToast} />;
      default: return <ConsolePage onViewAllClick={() => setIsCreateOpen(true)} showToast={showToast} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex items-center justify-center p-0 sm:p-4">
      <main className="max-w-md w-full relative h-[100dvh] sm:h-[850px] bg-white shadow-2xl rounded-none sm:rounded-[3rem] overflow-hidden border-0 sm:border-[8px] border-slate-900">
        {/* Global Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div 
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: 1, y: 20, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              className="absolute top-6 left-1/2 z-[100] bg-slate-900/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-2xl text-sm font-bold whitespace-nowrap"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="h-full overflow-y-auto no-scrollbar bg-slate-50">
          <AnimatePresence mode="wait">
            {renderPage()}
          </AnimatePresence>
        </div>
        
        <BottomNav 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onCreateClick={() => setIsCreateOpen(true)} 
        />

        <CreateModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
      </main>
    </div>
  );
}
