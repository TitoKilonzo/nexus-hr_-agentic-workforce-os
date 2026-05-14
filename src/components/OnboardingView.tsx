import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  ArrowRight, 
  FileText, 
  Shield, 
  Laptop, 
  Mail, 
  Bell,
  Play,
  RotateCcw
} from 'lucide-react';
import { MOCK_ONBOARDING, MOCK_EMPLOYEES } from '../constants';

export default function OnboardingView() {
  const newHires = MOCK_EMPLOYEES.filter(e => e.status === 'Onboarding');

  const workflowSteps = [
    { title: 'Identity Verification', icon: Shield, status: 'Completed', color: 'text-emerald-500' },
    { title: 'Accounting & Payroll', icon: FileText, status: 'Completed', color: 'text-emerald-500' },
    { title: 'Provisioning (SaaS/HW)', icon: Laptop, status: 'Active', color: 'text-indigo-600' },
    { title: 'Welcome Email Loop', icon: Mail, status: 'Pending', color: 'text-slate-400' },
    { title: 'Culture & Compliance', icon: Bell, status: 'Pending', color: 'text-slate-400' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Employee Ops</h2>
        <p className="text-slate-500 font-medium">Lifecycle automation engine active • v2.1.0-stable</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Ongoing New Hires */}
        <div className="lg:col-span-1 space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">Active Onboarding</p>
          {newHires.map((hire) => (
            <div key={hire.id} className="bg-white p-4 rounded-xl border border-sky-500 shadow-md ring-1 ring-sky-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-slate-100 border border-slate-200 text-slate-600 rounded flex items-center justify-center font-bold">
                  {hire.name[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-900 truncate text-sm">{hire.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{hire.role}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Provisioning</span>
                  <span>65%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-600 w-[65%] shadow-[0_0_8px_rgba(14,165,233,0.5)]"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Workflow Status */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-700 uppercase tracking-tight text-sm">Workflow: Tech Onboarding</h3>
                <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-[9px] font-bold rounded uppercase">Automated</span>
              </div>
              <div className="flex gap-2">
                <button className="p-1.5 border border-slate-200 rounded bg-white hover:bg-slate-50 text-slate-500 transition-colors"><RotateCcw size={14} /></button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded hover:bg-slate-800 text-[10px] font-bold uppercase tracking-wider shadow-md">
                  <Play size={10} fill="currentColor" />
                  <span>Resume Loop</span>
                </button>
              </div>
            </div>

            <div className="p-0 overflow-x-auto bg-white">
              <div className="flex items-start min-w-[700px] p-8 space-x-0 relative">
                {workflowSteps.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex flex-col items-center w-32 relative z-10">
                      <div className={`w-12 h-12 rounded flex items-center justify-center mb-3 transition-all ${
                        step.status === 'Completed' ? 'bg-emerald-50 border border-emerald-500 shadow-sm' :
                        step.status === 'Active' ? 'bg-sky-50 border border-sky-600 shadow-md shadow-sky-100 ring-2 ring-sky-100' :
                        'bg-slate-50 border border-slate-200 text-slate-400'
                      }`}>
                        <step.icon size={20} className={step.color} />
                      </div>
                      <p className={`text-[10px] font-bold text-center mb-1 uppercase tracking-tight ${step.status === 'Active' ? 'text-sky-900' : 'text-slate-900'}`}>
                        {step.title}
                      </p>
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${
                        step.status === 'Completed' ? 'text-emerald-600' : 
                        step.status === 'Active' ? 'text-sky-600' : 'text-slate-400'
                      }`}>
                        {step.status}
                      </span>
                    </div>
                    {idx < workflowSteps.length - 1 && (
                      <div className="flex-1 mt-6 relative">
                        <div className={`h-0.5 w-full rounded-full ${step.status === 'Completed' ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <Laptop size={14} className="text-sky-600" />
                <span>Account Provisioning Logs</span>
              </h4>
              <div className="space-y-2">
                {[
                  { app: 'Google Workspace', status: 'Success', time: '14m ago' },
                  { app: 'Slack', status: 'Success', time: '12m ago' },
                  { app: 'GitHub', status: 'Success', time: '10m ago' },
                  { app: 'Jira Core', status: 'In Progress', time: 'Now' },
                ].map((log, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors px-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${log.status === 'Success' ? 'bg-emerald-500' : 'bg-sky-500 animate-pulse'}`}></div>
                      <span className="text-xs font-bold text-slate-700">{log.app}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono italic">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                  <Shield size={14} className="text-sky-600" />
                  <span>Compliance Engine</span>
                </h4>
                <p className="text-[11px] font-medium text-slate-600 leading-relaxed mb-4">
                  Autonomous validation of regional identity documents and payroll tax registrations. Identity cluster confirmed for APAC/EU jurisdictions.
                </p>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded border border-emerald-100 flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Verified System Integrity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
