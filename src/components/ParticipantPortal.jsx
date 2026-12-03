import React, { useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  ClipboardCheck,
  FileBarChart2,
  LayoutDashboard,
  Lock,
  Send,
} from 'lucide-react';
import RadarChart from './RadarChart';
import AssessmentClarity, { getScoreMeaning } from './AssessmentClarity';
import CurriculumModules from './CurriculumModules';
import PrivateReportModal from './PrivateReportModal';

export default function ParticipantPortal({ state, onUpdate }) {
  const [tab, setTab] = useState('dashboard');
  const [showReport, setShowReport] = useState(false);
  const [checkinForm, setCheckinForm] = useState({
    progress: '',
    barrier: '',
    nextStep: '',
    supportNeeded: '',
  });

  const totalScore = Object.values(state.ratings).reduce((a, b) => a + b, 0);
  const meaning = getScoreMeaning(totalScore);
  const qtrYears = Math.max(0, (Number(state.aspirationalLifespan) || 0) - (Number(state.currentAge) || 0));

  const handleCheckinSubmit = (e) => {
    e.preventDefault();
    if (!checkinForm.progress.trim()) return;
    const entry = {
      week: `Week ${state.weeklyCheckins.length + 1} · Current Month`,
      ...checkinForm,
    };
    onUpdate({
      ...state,
      weeklyCheckins: [entry, ...state.weeklyCheckins],
    });
    setCheckinForm({ progress: '', barrier: '', nextStep: '', supportNeeded: '' });
  };

  const tabs = [
    { id: 'dashboard', label: 'My Blueprint', icon: LayoutDashboard },
    { id: 'assessment', label: '7 F’s Assessment & Clarity', icon: ClipboardCheck },
    { id: 'curriculum', label: '12-Month Curriculum', icon: BookOpen },
    { id: 'checkin', label: 'Weekly Check-In', icon: CheckSquare },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Participant Header */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" />
            Private Beneficiary Space · Personal Data Never Shared With Employer
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <h1 className="font-display text-2xl font-bold text-[#3E1A5E]">
              {state.legacyBrand ? `Legacy Brand: ${state.legacyBrand}` : 'My Financially Fulfilling Legacy™'}
            </h1>
          </div>
          <p className="text-xs text-gray-500">
            Enrollee: <strong>{state.participantName}</strong> · {state.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowReport(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E1A5E] hover:bg-[#5A2B82] text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <FileBarChart2 className="w-4 h-4 text-[#D9B745]" />
            Private Monthly Report &amp; PDF Blueprint
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                active
                  ? 'bg-[#B8961E] text-[#1E142B] border-[#B8961E] shadow-sm'
                  : 'bg-white text-[#3E1A5E] border-[#EFE3C4] hover:bg-[#FBF7EC]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === 'dashboard' && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Radar + Score */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between mb-2">
              <h2 className="font-display text-lg font-bold text-[#3E1A5E]">7 F’s Balance Radar</h2>
              <span className="text-xs font-extrabold text-[#3E1A5E] bg-[#FBF7EC] px-2.5 py-1 rounded-full border border-[#DFCFA6]">
                {totalScore} / 35
              </span>
            </div>
            <RadarChart ratings={state.ratings} size={270} />
            <div className="w-full mt-3 p-3.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] text-xs text-center">
              <strong className="text-[#3E1A5E]">{meaning.label}:</strong>{' '}
              <span className="text-gray-600">{meaning.text}</span>
            </div>
          </div>

          {/* Key Blueprint Cards */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">
                    Family Legacy Brand Name
                  </label>
                  <input
                    type="text"
                    value={state.legacyBrand}
                    onChange={(e) => onUpdate({ ...state, legacyBrand: e.target.value })}
                    placeholder="Fill in your family's legacy brand name..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm font-bold text-[#3E1A5E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">
                    Participant Name
                  </label>
                  <input
                    type="text"
                    value={state.participantName}
                    onChange={(e) => onUpdate({ ...state, participantName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm font-semibold text-[#3E1A5E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#3E1A5E] text-white">
                  <div className="text-[11px] text-purple-200">Q.T.R. Horizon</div>
                  <div className="text-xl font-extrabold text-[#D9B745]">{qtrYears} Years</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4]">
                  <div className="text-[11px] text-gray-500">Target F.I.R.E. Year</div>
                  <div className="text-xl font-extrabold text-[#3E1A5E]">
                    {state.fireData.targetFireYear}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4]">
                  <div className="text-[11px] text-gray-500">Modules Completed</div>
                  <div className="text-xl font-extrabold text-emerald-700">
                    {state.completedModules.length} / 12
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#3E1A5E]">
                  Immediate Weekly Action
                </h3>
                <button
                  onClick={() => setTab('assessment')}
                  className="text-xs font-bold text-[#B8961E] hover:underline cursor-pointer"
                >
                  Edit in Section 1 →
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] text-sm text-[#3E1A5E]">
                <strong>7-Day Habit:</strong>{' '}
                {state.habit7Days || 'Define your 7-day habit in the Assessment & Clarity tab.'}
              </div>
              <div className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/15 text-sm italic text-[#3E1A5E]">
                “{state.legacyStatement || 'Your 30-second Elevator Legacy Statement will appear here.'}”
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'assessment' && <AssessmentClarity state={state} onUpdate={onUpdate} />}
      {tab === 'curriculum' && <CurriculumModules state={state} onUpdate={onUpdate} />}

      {tab === 'checkin' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCheckinSubmit}
            className="lg:col-span-6 bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
                Weekly Rhythm (5 min · Mobile Friendly)
              </span>
              <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
                Submit Weekly Progress Update
              </h2>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3E1A5E] mb-1">
                1. Progress this week (roadmap action completed)
              </label>
              <textarea
                rows={2}
                required
                value={checkinForm.progress}
                onChange={(e) => setCheckinForm({ ...checkinForm, progress: e.target.value })}
                placeholder="What moved forward this week?"
                className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3E1A5E] mb-1">
                2. Barrier or challenge encountered
              </label>
              <input
                type="text"
                value={checkinForm.barrier}
                onChange={(e) => setCheckinForm({ ...checkinForm, barrier: e.target.value })}
                placeholder="e.g., Shift schedule, unexpected expense..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3E1A5E] mb-1">3. Next step</label>
              <input
                type="text"
                value={checkinForm.nextStep}
                onChange={(e) => setCheckinForm({ ...checkinForm, nextStep: e.target.value })}
                placeholder="Immediate step for next 7 days"
                className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3E1A5E] mb-1">
                4. Any support needed? (Anonymised for group trends)
              </label>
              <input
                type="text"
                value={checkinForm.supportNeeded}
                onChange={(e) => setCheckinForm({ ...checkinForm, supportNeeded: e.target.value })}
                placeholder="Optional request for coaching or resources"
                className="w-full px-3.5 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#3E1A5E] hover:bg-[#5A2B82] text-white font-bold text-sm cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#D9B745]" />
              Log Weekly Update
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
            <h3 className="font-display text-lg font-bold text-[#3E1A5E]">My Check-In History</h3>
            {state.weeklyCheckins.length === 0 ? (
              <p className="text-sm text-gray-500">No weekly updates logged yet.</p>
            ) : (
              <div className="space-y-3">
                {state.weeklyCheckins.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-1.5 text-xs"
                  >
                    <div className="font-extrabold text-[#B8961E]">{item.week}</div>
                    <div>
                      <strong>Progress:</strong> {item.progress}
                    </div>
                    {item.barrier && (
                      <div>
                        <strong>Barrier:</strong> {item.barrier}
                      </div>
                    )}
                    {item.nextStep && (
                      <div>
                        <strong>Next Step:</strong> {item.nextStep}
                      </div>
                    )}
                    {item.supportNeeded && (
                      <div className="text-[#3E1A5E]">
                        <strong>Support Requested:</strong> {item.supportNeeded}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {showReport && <PrivateReportModal state={state} onClose={() => setShowReport(false)} />}
    </div>
  );
}
