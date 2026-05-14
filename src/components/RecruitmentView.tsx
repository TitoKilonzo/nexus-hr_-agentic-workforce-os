import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Upload, BrainCircuit, Loader2, Sparkles, ChevronRight, Mail, Plus, X, Edit, Trash2 } from 'lucide-react';
import { getCandidates, createCandidate, updateCandidate, deleteCandidate, getJobs } from '../services/database';
import { rankCandidates, Candidate as AICandidate } from '../services/aiService';
import { MOCK_CANDIDATES, MOCK_JOBS } from '../constants';
import { Job, Candidate } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface RecruitmentViewProps {
  isDemoMode?: boolean;
}

export default function RecruitmentView({ isDemoMode = false }: RecruitmentViewProps) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [minExperience, setMinExperience] = useState(0);
  const [isRanking, setIsRanking] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isAddingCandidate, setIsAddingCandidate] = useState(false);
  const [isEditingCandidate, setIsEditingCandidate] = useState<Candidate | null>(null);
  const [newCandidate, setNewCandidate] = useState({ name: '', email: '', role: '', experience: 2, skills: '' });
  const [emailError, setEmailError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [isDemoMode]);

  const loadData = async () => {
    try {
      if (isDemoMode) {
        setCandidates(MOCK_CANDIDATES);
        setJobs(MOCK_JOBS);
        if (MOCK_JOBS.length > 0 && !selectedJob) {
          setSelectedJob(MOCK_JOBS[0]);
        }
      } else {
        const [candidatesData, jobsData] = await Promise.all([
          getCandidates(),
          getJobs()
        ]);
        setCandidates(candidatesData);
        setJobs(jobsData);
        if (jobsData.length > 0 && !selectedJob) {
          setSelectedJob(jobsData[0]);
        }
      }
    } catch (error) {
      console.error('Error loading recruitment data:', error);
      if (isDemoMode) {
        setCandidates(MOCK_CANDIDATES);
        setJobs(MOCK_JOBS);
        if (MOCK_JOBS.length > 0 && !selectedJob) {
          setSelectedJob(MOCK_JOBS[0]);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleRankCandidates = async () => {
    if (!selectedJob) return;
    
    setIsRanking(true);
    const jd = `${selectedJob.title} in ${selectedJob.department}. Location: ${selectedJob.location}. Type: ${selectedJob.type}.`;
    let ranked: Candidate[] = [];

    if (isDemoMode) {
      ranked = candidates
        .map((candidate) => ({
          ...candidate,
          rank: 100 - candidate.experience * 5,
          summary: `Strong ${candidate.skills.slice(0, 3).join(', ')} experience with ${candidate.experience} years in ${candidate.role}.`,
        }))
        .sort((a, b) => (b.rank ?? 0) - (a.rank ?? 0));
    } else {
      ranked = await rankCandidates(candidates, jd);
      for (const candidate of ranked) {
        if (candidate.id) {
          await updateCandidate(candidate.id, { rank: candidate.rank, summary: candidate.summary });
        }
      }
    }
    
    setCandidates(ranked);
    setIsRanking(false);
  };

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = 
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesExperience = candidate.experience >= minExperience;
    
    return matchesSearch && matchesExperience;
  });

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newCandidate.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    
    const skills = newCandidate.skills ? newCandidate.skills.split(',').map(s => s.trim()) : [];
    const candidateData: Candidate = {
      id: Date.now().toString(),
      name: newCandidate.name,
      email: newCandidate.email,
      role: newCandidate.role || 'Professional',
      experience: newCandidate.experience,
      skills: skills,
      status: 'New'
    };
    
    if (isDemoMode) {
      setCandidates([candidateData, ...candidates]);
      setIsAddingCandidate(false);
      setNewCandidate({ name: '', email: '', role: '', experience: 2, skills: '' });
      return;
    }

    const created = await createCandidate(candidateData);
    if (created) {
      setCandidates([created, ...candidates]);
      setIsAddingCandidate(false);
      setNewCandidate({ name: '', email: '', role: '', experience: 2, skills: '' });
    }
  };

  const handleEditCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditingCandidate || !validateEmail(newCandidate.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    
    const skills = newCandidate.skills ? newCandidate.skills.split(',').map(s => s.trim()) : [];
    const updatedCandidate: Candidate = {
      ...isEditingCandidate,
      name: newCandidate.name,
      email: newCandidate.email,
      role: newCandidate.role,
      experience: newCandidate.experience,
      skills: skills,
    };

    if (isDemoMode) {
      setCandidates(candidates.map(c => c.id === updatedCandidate.id ? updatedCandidate : c));
      setIsEditingCandidate(null);
      setNewCandidate({ name: '', email: '', role: '', experience: 2, skills: '' });
      return;
    }

    const updated = await updateCandidate(isEditingCandidate.id!, {
      name: newCandidate.name,
      email: newCandidate.email,
      role: newCandidate.role,
      experience: newCandidate.experience,
      skills: skills
    });
    
    if (updated) {
      setCandidates(candidates.map(c => c.id === updated.id ? updated : c));
      setIsEditingCandidate(null);
      setNewCandidate({ name: '', email: '', role: '', experience: 2, skills: '' });
    }
  };

  const handleDeleteCandidate = async (candidateId: string) => {
    if (isDemoMode) {
      setCandidates(candidates.filter(c => c.id !== candidateId));
      return;
    }

    if (await deleteCandidate(candidateId)) {
      setCandidates(candidates.filter(c => c.id !== candidateId));
    }
  };

  const startEdit = (candidate: Candidate) => {
    setIsEditingCandidate(candidate);
    setNewCandidate({
      name: candidate.name,
      email: candidate.email,
      role: candidate.role,
      experience: candidate.experience,
      skills: candidate.skills.join(', ')
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Talent Pipeline</h2>
          <p className="text-slate-500 font-medium">Autonomous candidate ranking and sourcing agents active.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAddingCandidate(true)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg bg-white shadow-sm hover:bg-slate-50 transition-colors text-sm font-semibold"
          >
            <Plus size={16} />
            <span>Add Candidate</span>
          </button>
          <button className="hidden md:flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg bg-white shadow-sm hover:bg-slate-50 transition-colors text-sm font-semibold">
            <Upload size={16} />
            <span>Import Resumes</span>
          </button>
          <button 
            onClick={handleRankCandidates}
            disabled={isRanking}
            className="flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors disabled:opacity-50 shadow-md shadow-sky-100 text-sm font-semibold"
          >
            {isRanking ? <Loader2 size={16} className="animate-spin" /> : <BrainCircuit size={16} />}
            <span>Compute AI Rankings</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {(isAddingCandidate || isEditingCandidate) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xl shadow-sky-100/20 mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{isEditingCandidate ? 'Edit Candidate' : 'Add New Candidate'}</h3>
                  <p className="text-xs text-slate-500 font-medium">{isEditingCandidate ? 'Update candidate details.' : 'Manually enter candidate details for AI processing.'}</p>
                </div>
                <button 
                  onClick={() => {
                    setIsAddingCandidate(false);
                    setIsEditingCandidate(null);
                    setNewCandidate({ name: '', email: '', role: '', experience: 2, skills: '' });
                  }}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={isEditingCandidate ? handleEditCandidate : handleAddCandidate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={newCandidate.name}
                    onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 focus:bg-white focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={newCandidate.email}
                    onChange={(e) => {
                      setNewCandidate({ ...newCandidate, email: e.target.value });
                      if (emailError) setEmailError('');
                    }}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-2 rounded-xl bg-slate-50 border ${emailError ? 'border-rose-300 focus:ring-rose-500/10 focus:border-rose-500' : 'border-slate-100 hover:border-slate-200 focus:ring-sky-500/10 focus:border-sky-500'} transition-all text-sm outline-none`}
                  />
                  {emailError && (
                    <p className="text-[10px] font-bold text-rose-500 mt-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-500" /> {emailError}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Role</label>
                  <input 
                    type="text" 
                    value={newCandidate.role}
                    onChange={(e) => setNewCandidate({ ...newCandidate, role: e.target.value })}
                    placeholder="e.g. UX Designer"
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 focus:bg-white focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Years Experience</label>
                  <input 
                    required
                    type="number" 
                    min="0"
                    max="50"
                    value={newCandidate.experience}
                    onChange={(e) => setNewCandidate({ ...newCandidate, experience: parseInt(e.target.value) || 0 })}
                    placeholder="2"
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 focus:bg-white focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Skills (comma-separated)</label>
                  <input 
                    type="text" 
                    value={newCandidate.skills}
                    onChange={(e) => setNewCandidate({ ...newCandidate, skills: e.target.value })}
                    placeholder="React, Node.js, PostgreSQL"
                    className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 focus:bg-white focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-sm outline-none"
                  />
                </div>
                <div className="flex items-end md:col-span-2">
                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-bold text-sm shadow-lg shadow-slate-200"
                  >
                    {isEditingCandidate ? 'Update Candidate' : 'Add to Pipeline'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Jobs List (LHS) */}
        <div className="xl:col-span-1 space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">Active Roles</p>
          {jobs.map((job) => (
            <button
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedJob?.id === job.id 
                ? 'bg-white border-sky-500 shadow-md ring-1 ring-sky-500' 
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                  job.status === 'Open' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                }`}>
                  {job.status}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">#ID-{job.id}</span>
              </div>
              <p className="font-bold text-slate-900 truncate text-sm">{job.title}</p>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold">{job.department} • {job.location}</p>
            </button>
          ))}
        </div>

        {/* Candidates List (Main) */}
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col lg:flex-row gap-6 items-center shadow-sm">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, skill, or role..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 focus:bg-white transition-all text-sm outline-none"
              />
            </div>
            
            <div className="w-full lg:w-64 space-y-1.5 shrink-0">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Experience Threshold</label>
                <span className="text-xs font-bold text-sky-600 font-mono">{minExperience}+ Years</span>
              </div>
              <input 
                type="range"
                min="0"
                max="15"
                step="1"
                value={minExperience}
                onChange={(e) => setMinExperience(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500 hover:accent-sky-600 transition-all"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button className="px-3 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 text-sm font-semibold flex items-center gap-2 transition-colors">
                <Filter size={14} /> 
                <span className="hidden sm:inline">Advanced</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredCandidates.length > 0 ? (
              filteredCandidates.map((candidate, idx) => (
                <motion.div 
                  key={candidate.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative overflow-hidden agent-card"
                >
                  {candidate.rank && (
                    <div className="absolute top-0 right-0 p-2 bg-sky-50 border-l border-b border-sky-100 rounded-bl-lg flex items-center gap-1.5 shadow-sm">
                      <Sparkles size={12} className="text-sky-600" />
                      <span className="text-[10px] font-bold text-sky-700 uppercase">AI Score: {candidate.rank}/10</span>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-lg font-bold text-slate-600 shrink-0">
                      {candidate.name[0]}
                    </div>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-slate-900">{candidate.name}</h4>
                          {idx === 0 && candidate.rank && (
                            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[9px] font-bold rounded uppercase tracking-widest">Matched</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                          <Mail size={12} className="shrink-0" />
                          <span>{candidate.email}</span>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-tight">{candidate.role} • {candidate.experience} Years</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {candidate.skills.map(s => (
                          <span key={s} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded font-medium border border-slate-200/50">{s}</span>
                        ))}
                      </div>
                      {candidate.summary && (
                        <div className="mt-3 bg-sky-50/50 rounded-lg border border-sky-100/50 p-3 italic">
                          <p className="text-xs text-sky-800 font-medium leading-relaxed">
                            "{candidate.summary}"
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 shrink-0 self-end md:self-center">
                      <button 
                        onClick={() => startEdit(candidate)}
                        className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-400 hover:text-slate-600"
                        title="Edit candidate"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteCandidate(candidate.$id!)}
                        className="p-2 border border-slate-200 rounded-lg hover:bg-rose-50 hover:border-rose-200 transition-colors text-slate-400 hover:text-rose-600"
                        title="Delete candidate"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-xs font-bold shadow-sm">
                        Interview
                      </button>
                      <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-400">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-200">
                <div className="h-12 w-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-slate-300" size={24} />
                </div>
                <h3 className="text-slate-900 font-bold">No candidates find</h3>
                <p className="text-sm text-slate-500 mt-1">Try adjusting your filters or experience threshold.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
