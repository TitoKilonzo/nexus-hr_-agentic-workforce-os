import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  MessageSquare, 
  LayoutDashboard, 
  Settings, 
  FileText, 
  Briefcase, 
  ShieldCheck, 
  Network,
  Zap,
  Menu,
  X,
  ChevronRight,
  UserCheck,
  LogOut,
  Lock,
  ArrowRight,
  Bell,
  Search as SearchIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DashboardView from './components/DashboardView';
import RecruitmentView from './components/RecruitmentView';
import OnboardingView from './components/OnboardingView';
import SupportView from './components/SupportView';
import ArchitectureView from './components/ArchitectureView';
import LoginView from './components/LoginView';
import { account } from './services/appwrite';

type View = 'dashboard' | 'recruitment' | 'onboarding' | 'support' | 'architecture' | 'settings';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'Agent Alpha completed candidate ranking for "Senior Frontend".', time: '2m ago', type: 'success' },
    { id: 2, text: 'New onboarding sequence initiated for 3 employees.', time: '15m ago', type: 'info' },
    { id: 3, text: 'System load anomaly detected in Vector DB.', time: '1h ago', type: 'warning' },
  ]);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      await account.get();
      setIsLoggedIn(true);
    } catch (error) {
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await account.deleteSession('current');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggedIn(false);
      setIsDemoMode(false);
    }
  };

  const handleDemoLogin = () => {
    setIsDemoMode(true);
    setIsLoggedIn(true);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'recruitment', label: 'Talent Acquisition', icon: UserPlus },
    { id: 'onboarding', label: 'Onboarding', icon: UserCheck },
    { id: 'support', label: 'Employee Support', icon: MessageSquare },
    { id: 'architecture', label: 'System Architecture', icon: Network },
    { id: 'settings', label: 'HR Config', icon: Settings },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <DashboardView isDemoMode={isDemoMode} />;
      case 'recruitment': return <RecruitmentView isDemoMode={isDemoMode} />;
      case 'onboarding': return <OnboardingView />;
      case 'support': return <SupportView />;
      case 'architecture': return <ArchitectureView />;
      case 'settings': return <div className="p-8"><h2 className="text-2xl font-bold mb-4 text-slate-900 uppercase tracking-tight">System Settings</h2><p className="text-slate-500 font-medium">Configuration for HRIS, ATS, and AI Governance models.</p></div>;
      default: return <DashboardView isDemoMode={isDemoMode} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-sky-500/30 border-t-sky-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Initializing Nexus Core...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginView onLogin={() => {
      setIsDemoMode(false);
      setIsLoggedIn(true);
    }} onDemoLogin={handleDemoLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden uppercase-tracking-none">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-white border-r border-slate-200 flex flex-col z-20"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white font-bold text-xl shadow-lg shadow-slate-200">
            N
          </div>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">
                NEXUS <span className="font-light text-slate-400">HR</span>
              </h1>
              <p className="text-[10px] font-bold text-sky-600 uppercase tracking-widest mt-1">Workforce OS</p>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-6">
          <div className="space-y-1">
            {isSidebarOpen && <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Orchestration</p>}
            {navItems.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as View)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all text-sm font-medium ${
                  activeView === item.id 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={18} />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            {isSidebarOpen && <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">System Layers</p>}
            {navItems.slice(4).map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as View)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all text-sm font-medium ${
                  activeView === item.id 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={18} />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="rounded-xl bg-sky-50 p-4 border border-sky-100 mb-4 hidden sm:block">
            {isSidebarOpen ? (
              <>
                <p className="text-[10px] font-bold text-sky-800 uppercase mb-2">LLM Infrastructure</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-sky-700">Gemini 3 (Reasoning)</span>
                    <span className="text-sky-600">Active</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-sky-700">Claude 3 (Parsing)</span>
                    <span className="text-sky-600">Idle</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex justify-center"><Zap size={16} className="text-sky-600" /></div>
            )}
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg text-slate-400 hover:bg-slate-50"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto scroll-smooth flex flex-col">
        {/* Header */}
        <header className="sticky top-0 bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 z-30 shadow-sm shrink-0">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 capitalize">
              {activeView.replace('-', ' ')}
            </h1>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 hidden md:flex">
              <div className="h-2 w-2 rounded-full bg-emerald-500 status-pulse"></div>
              <span className="text-[10px] font-bold text-slate-600 uppercase">System Online: 99.8%</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Global Search */}
            <div className="relative group hidden lg:block">
              <input 
                type="text" 
                placeholder="Neural search..."
                className="w-64 pl-9 pr-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all"
              />
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-full transition-all relative ${showNotifications ? 'bg-sky-50 text-sky-600 border-sky-100' : 'text-slate-400 hover:bg-slate-50 border-transparent'}`}
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/20"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-200 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 uppercase">Agent Alerts</h4>
                      <button className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Clear Logs</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                          <p className="text-xs text-slate-700 font-medium leading-relaxed mb-1">{n.text}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-slate-400">{n.time}</span>
                            <span className={`h-1 w-1 rounded-full ${n.type === 'warning' ? 'bg-amber-500' : 'bg-sky-500'}`}></span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-slate-50 text-center">
                      <button className="text-[10px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors">View All Signals</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4 border-l border-slate-200 pl-4 ml-2">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-bold leading-none uppercase text-slate-400 mb-1">Architect Mode</p>
                <p className="text-sm font-bold text-slate-900">Sarah Jenkins</p>
              </div>
              <button 
                onClick={handleLogout}
                className="h-10 w-10 rounded-full bg-slate-900 border-2 border-white shadow-md flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all group overflow-hidden relative"
              >
                <Users size={20} className="group-hover:opacity-0 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-rose-600">
                  <LogOut size={16} />
                </div>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 max-w-7xl w-full mx-auto grid-pattern overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="h-8 border-t border-slate-200 bg-slate-50 px-8 flex items-center justify-between text-[10px] font-medium text-slate-500 shrink-0">
          <div>Memory Stack: 14.8GB / 32GB • Vector Index: HR_KNOWLEDGE_BASE_v9</div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">API: Greenhouse (OK), Workday (OK), BambooHR (OK)</span>
            <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
              <ShieldCheck size={12} /> Secure Tunnel Active
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
