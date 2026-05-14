import React, { useState, useEffect } from 'react';
import { Users, UserPlus, FileCheck, TrendingUp, Clock, AlertCircle, RefreshCw, Sparkles, Settings, Database } from 'lucide-react';
import { getJobs, getEmployees } from '../services/database';
import { initializeSampleData } from '../services/setup';
import { MOCK_JOBS, MOCK_EMPLOYEES } from '../constants';
import { Job, Employee } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardViewProps {
  isDemoMode?: boolean;
}

export default function DashboardView({ isDemoMode = false }: DashboardViewProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastSync, setLastSync] = useState(new Date().toLocaleTimeString());
  const [jobs, setJobs] = useState<Job[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [isDemoMode]);

  const loadData = async () => {
    try {
      if (isDemoMode) {
        setJobs(MOCK_JOBS);
        setEmployees(MOCK_EMPLOYEES);
      } else {
        const [jobsData, employeesData] = await Promise.all([
          getJobs(),
          getEmployees()
        ]);
        setJobs(jobsData);
        setEmployees(employeesData);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      if (isDemoMode) {
        setJobs(MOCK_JOBS);
        setEmployees(MOCK_EMPLOYEES);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const [isSettingUp, setIsSettingUp] = useState(false);

  const handleUpdate = async () => {
    setIsUpdating(true);
    await loadData();
    setIsUpdating(false);
    setLastSync(new Date().toLocaleTimeString());
  };

  const handleSetup = async () => {
    setIsSettingUp(true);
    try {
      if (isDemoMode) {
        setJobs(MOCK_JOBS);
        setEmployees(MOCK_EMPLOYEES);
      } else {
        await initializeSampleData();
        await loadData(); // Reload data after setup
      }
    } catch (error) {
      console.error('Setup failed:', error);
    } finally {
      setIsSettingUp(false);
    }
  };

  const stats = [
    { label: 'Total Employees', value: employees.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Open Positions', value: jobs.filter(j => j.status === 'Open').length, icon: UserPlus, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Onboarding', value: employees.filter(e => e.status === 'Onboarding').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Compliance Rate', value: '98.2%', icon: FileCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">System Overview</h2>
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles size={10} /> Localized Cloud
            </div>
          </div>
          <p className="text-slate-500 font-medium">Autonomous HR Multi-Agent Architecture • v2.4.0 • Last Sync: {lastSync}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleSetup}
            disabled={isSettingUp}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white shadow-sm hover:bg-slate-50 transition-colors text-sm font-semibold disabled:opacity-50"
          >
            {isSettingUp ? <RefreshCw size={16} className="animate-spin" /> : <Database size={16} />}
            <span>{isSettingUp ? 'Setting up...' : 'Load Sample Data'}</span>
          </button>
          <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-slate-50 transition-colors">Export Specs</button>
          <button 
            onClick={handleUpdate}
            disabled={isUpdating}
            className={`flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-slate-200 hover:bg-slate-800 transition-all ${isUpdating ? 'animate-pulse' : ''}`}
          >
            {isUpdating ? <RefreshCw size={16} className="animate-spin" /> : <RefreshCw size={16} />}
            <span>{isUpdating ? 'Syncing Nodes...' : 'Deploy Update'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isUpdating && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 bg-sky-900 text-white rounded-2xl flex items-center justify-between shadow-2xl shadow-sky-900/20 overflow-hidden"
          >
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center animate-spin">
                <Settings size={20} className="text-sky-300" />
              </div>
              <div>
                <p className="text-sm font-bold">Neural Resync in Progress</p>
                <p className="text-[10px] text-sky-200 uppercase tracking-widest font-medium">Re-mapping organizational graph vectors...</p>
              </div>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-4 w-1 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-sky-400 transition-all group">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <div className={`p-1.5 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={18} />
              </div>
            </div>
            <p className="mt-2 text-[10px] text-emerald-600 font-bold uppercase">↑ 14.2% stability</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[520px]">
        {/* Active Agents (Formerly Recent Activity) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
            <h3 className="font-bold text-slate-700 uppercase tracking-tight text-sm">Active Agents Orchestration</h3>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold rounded text-slate-500">REFLEXION MODE</span>
            </div>
          </div>
          <div className="flex-1 p-6 grid grid-cols-2 gap-4 auto-rows-min">
            <div className="agent-card rounded-lg border border-slate-100 p-4 bg-slate-50/50">
              <div className="flex items-start justify-between mb-2">
                <div className="h-8 w-8 rounded bg-sky-500 flex items-center justify-center text-white font-bold">TS</div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">ACTIVE</span>
              </div>
              <p className="font-bold text-sm">Talent Scout Agent</p>
              <p className="text-xs text-slate-500 mt-1">Parsing {jobs.filter(j => j.status === 'Open').length} open roles pipeline...</p>
            </div>

            <div className="agent-card rounded-lg border border-slate-100 p-4 bg-slate-50/50">
              <div className="flex items-start justify-between mb-2">
                <div className="h-8 w-8 rounded bg-indigo-500 flex items-center justify-center text-white font-bold">OB</div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-500 rounded">IDLE</span>
              </div>
              <p className="font-bold text-sm">Onboarding Specialist</p>
              <p className="text-xs text-slate-500 mt-1">Awaiting HCM trigger events.</p>
            </div>

            <div className="agent-card rounded-lg border border-slate-100 p-4 bg-slate-50/50">
              <div className="flex items-start justify-between mb-2">
                <div className="h-8 w-8 rounded bg-amber-500 flex items-center justify-center text-white font-bold">PA</div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-sky-100 text-sky-700 rounded">SYNCING</span>
              </div>
              <p className="font-bold text-sm">Payroll Automator</p>
              <p className="text-xs text-slate-500 mt-1">Calculating tax variations for regions.</p>
            </div>

            <div className="agent-card rounded-lg border border-slate-100 p-4 bg-slate-50/50">
              <div className="flex items-start justify-between mb-2">
                <div className="h-8 w-8 rounded bg-rose-500 flex items-center justify-center text-white font-bold">CR</div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">ACTIVE</span>
              </div>
              <p className="font-bold text-sm">Compliance Auditor</p>
              <p className="text-xs text-slate-500 mt-1">Scanning PII data in support channels.</p>
            </div>
          </div>
        </div>

        {/* Approval Queue (HITL) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-700 uppercase tracking-tight text-sm">Approval Queue (HITL)</h3>
          </div>
          <div className="flex-1 p-4 space-y-4">
            <div className="p-3 rounded-lg border border-amber-100 bg-amber-50/30">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Offer Review</span>
                <span className="text-[10px] text-slate-400 font-mono italic">4m ago</span>
              </div>
              <p className="text-xs font-bold text-slate-900">Engineering Lead - Remote</p>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">Agent suggests $195k (92nd percentile). Requires human sign-off.</p>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 bg-amber-600 text-white text-[10px] font-bold py-1.5 rounded hover:bg-amber-700 transition shadow-sm shadow-amber-200">Approve</button>
                <button className="flex-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold py-1.5 rounded hover:bg-slate-50 transition">Details</button>
              </div>
            </div>
            
            <div className="p-3 rounded-lg border border-slate-100 bg-slate-50/30 opacity-60">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold text-slate-700 uppercase">Policy Exception</span>
                <span className="text-[10px] text-slate-400 font-mono italic">1h ago</span>
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">Leave Request - Sarah Miller</p>
              <p className="text-[10px] text-slate-500 mt-1">Agent flagged unusual pattern.</p>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 text-center">
            <button className="text-[10px] font-bold text-sky-600 uppercase tracking-widest hover:underline">View All 12 Tasks</button>
          </div>
        </div>
      </div>
    </div>
  );
}
