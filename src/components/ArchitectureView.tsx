import React from 'react';
import { Network, Database, Zap, ShieldCheck, Map, Code, Cpu, Workflow, ListChecks, Layers } from 'lucide-react';

export default function ArchitectureView() {
  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 uppercase-tracking-tight">System Specification</h2>
        <p className="text-slate-500 font-medium italic">Autonomous Multi-Agent Orchestration • 24/7 Self-Healing Logic</p>
      </div>

      {/* 1. Agent Orchestration */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
          <Cpu className="text-slate-900" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">1. Orchestration Layer</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-bold flex items-center gap-2 mb-4 text-sky-700 uppercase tracking-tight text-sm">
              <Workflow size={16} />
              Reasoning Engine
            </h4>
            <ul className="space-y-4 text-xs font-medium text-slate-600 leading-relaxed">
              <li><span className="font-bold text-slate-900 underline decoration-sky-500/30 decoration-2">The Supervisor:</span> Advanced router utilizing Reflexion patterns to validate agent outputs before HCM commit.</li>
              <li><span className="font-bold text-slate-900 underline decoration-sky-500/30 decoration-2">Domain Agents:</span> Isolated sub-agents with specific toolsets (ATS_READ, HCM_WRITE, CALENDAR_SYNC).</li>
              <li><span className="font-bold text-slate-900 underline decoration-sky-500/30 decoration-2">Consistency Guardian:</span> Monitors cross-platform data integrity (Slack vs. Workday) synchronously.</li>
            </ul>
          </div>
          <div className="bg-slate-900 text-slate-300 p-6 rounded-xl shadow-xl font-mono text-[10px] overflow-x-auto border border-slate-800">
            <h4 className="text-white mb-4 flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-widest">
              <Code size={14} />
              Reasoning Trace
            </h4>
            <div className="space-y-2 opacity-80">
              <p className="text-sky-400"># SYSTEM_BOOT_SEQUENCE</p>
              <p>"Role: Talent Scout. Goal: Fill JD-882. Constraints: No Bias, Skill-centric."</p>
              <p className="text-slate-500 mt-4">// EXECUTION</p>
              <p>THOUGHT: Candidate 402 matches 9/10 criteria. High confidence.</p>
              <p>ACTION: Schedule_Interview(candidate_id="402", manager_id="123")</p>
              <p className="text-emerald-400 mt-4">&gt;&gt; SUCCESS: Internal approval loop initiated.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Integrations & API */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
          <Zap className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold">2. Integration Ecosystem</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold mb-3 flex items-center gap-2">Core HRIS / ATS</h4>
            <div className="flex flex-wrap gap-2">
              {['Workday', 'BambooHR', 'Lever', 'Greenhouse', 'SAP', 'SuccessFactors'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">{tag}</span>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              Bi-directional sync via Webhooks/REST. Agent updates employee records and moves candidate stages autonomously.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold mb-3 flex items-center gap-2">Communication</h4>
            <div className="flex flex-wrap gap-2">
              {['Slack', 'Microsoft Teams', 'Outlook', 'Gmail'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full font-medium">{tag}</span>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              Interacts directly where employees live. Chatbots in Slack, Email triggers for compliance and e-signatures.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold mb-3 flex items-center gap-2">Infrastructure</h4>
            <div className="flex flex-wrap gap-2">
              {['Okta', 'Azure AD', 'JumpCloud', 'GWS Admin'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-full font-medium">{tag}</span>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              Automated account provisioning. Groups, mailing lists, and software licenses handled via SCIM/Graph API.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Security & Compliance */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
          <ShieldCheck className="text-slate-900" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">2. Security & Compliance</h3>
        </div>
        <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <ShieldCheck size={160} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
            <div>
              <h4 className="text-base font-bold mb-4 flex items-center gap-2 text-sky-400 uppercase tracking-tight">
                <Layers size={16} />
                Governance Layers
              </h4>
              <ul className="space-y-4 text-[11px] text-slate-300 font-medium">
                <li><span className="font-bold text-white uppercase tracking-widest text-[9px] block mb-1">PII Redaction Engine:</span> Zero-leak filtering of sensitive identifiers before LLM ingestion.</li>
                <li><span className="font-bold text-white uppercase tracking-widest text-[9px] block mb-1">Role-Based Access (RBAC):</span> Strict isolation of employee compensation and performance records.</li>
              </ul>
            </div>
            <div>
              <h4 className="text-base font-bold mb-4 flex items-center gap-2 text-sky-400 uppercase tracking-tight">
                <ListChecks size={16} />
                Bias Neutralization
              </h4>
              <ul className="space-y-4 text-[11px] text-slate-300 font-medium">
                <li><span className="font-bold text-white uppercase tracking-widest text-[9px] block mb-1">De-biased Logic:</span> Explicit system instructions to disregard demographic markers.</li>
                <li><span className="font-bold text-white uppercase tracking-widest text-[9px] block mb-1">Audit Traceability:</span> Cryptographically signed reasoning logs for every automated decision.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MVP Roadmap */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
          <Map className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold">4. Implementation Roadmap</h3>
        </div>
        <div className="space-y-4">
          {[
            { phase: 'Phase 1: Knowledge & Support (Months 1-2)', description: 'Deploy RAG-based AI Assistant for Employee Support. Integrate with Slack/Handbook.' },
            { phase: 'Phase 2: Talent Intelligence (Months 2-4)', description: 'Launch Resume Parser & Ranking Agent. Connect to ATS (Greenhouse/Lever) via API.' },
            { phase: 'Phase 3: Automated Onboarding (Months 4-6)', description: 'Integrate with IT (Okta/Jira). Automate account creation and welcome loops.' },
            { phase: 'Phase 4: Predictive HR & Payroll (Months 6+)', description: 'Deploy churn prediction & automated payroll sync. Multi-agent refined collaboration.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-6 items-start group">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs ring-4 ring-indigo-50 z-10 transition-transform group-hover:scale-110">
                  {i + 1}
                </div>
                {i < 3 && <div className="w-0.5 h-16 bg-slate-200 my-1"></div>}
              </div>
              <div className="flex-1 pt-1">
                <h4 className="font-bold text-slate-900 mb-1">{item.phase}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Tech Stack Recommendations */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
          <Database className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold">5. Recommended Technical Stack</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h5 className="font-bold text-xs text-indigo-600 uppercase mb-4">LLMs & Models</h5>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>Gemini 1.5 Pro (Multimodal)</li>
              <li>GPT-4o (Reasoning)</li>
              <li>Mistral Large (On-Prem option)</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h5 className="font-bold text-xs text-indigo-600 uppercase mb-4">Orchestration</h5>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>LangGraph (Cycles/State)</li>
              <li>CrewAI (Role-playing)</li>
              <li>AutoGPT (Autonomous chains)</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h5 className="font-bold text-xs text-indigo-600 uppercase mb-4">Vector Database</h5>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>Pinecone (Serverless)</li>
              <li>Weaviate (Multi-model)</li>
              <li>ChromaDB (Local testing)</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h5 className="font-bold text-xs text-indigo-600 uppercase mb-4">Automation / iPaaS</h5>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>MuleSoft / Workato</li>
              <li>Zapier Central (No-code AI)</li>
              <li>n8n (Self-hosted/Open)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Implementation Options */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-sm text-slate-600">
            <span className="font-bold text-xs">01</span>
          </div>
          <h4 className="font-bold text-slate-900">No-Code Path</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Use Zapier Central or Make.com with OpenAI/Claude modules. Best for teams under 100 people with standard pipelines.
          </p>
        </div>
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-sm text-indigo-600">
            <span className="font-bold text-xs">02</span>
          </div>
          <h4 className="font-bold text-slate-900">Low-Code Path</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Combine Retool for UI, Flowise for AI workflows, and Supabase for data. Perfect for mid-market scale (100-1000).
          </p>
        </div>
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center border border-indigo-700 shadow-md text-white">
            <span className="font-bold text-xs">03</span>
          </div>
          <h4 className="font-bold text-slate-900 text-indigo-900">Enterprise Custom</h4>
          <p className="text-xs text-indigo-700/60 leading-relaxed font-medium">
            Full Python/LangChain stack with React frontend, isolated cloud infrastructure, and proprietary RAG. For global organizations.
          </p>
        </div>
      </div>
    </div>
  );
}
