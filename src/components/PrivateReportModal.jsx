import React from 'react';
import { PILLARS } from '../data/curriculum';
import { getScoreMeaning } from './AssessmentClarity';
import { Printer, X, Lock } from 'lucide-react';

export default function PrivateReportModal({ state, onClose }) {
  const totalScore = Object.values(state.ratings).reduce((a, b) => a + b, 0);
  const meaning = getScoreMeaning(totalScore);
  const qtrYears = Math.max(0, (Number(state.aspirationalLifespan) || 0) - (Number(state.currentAge) || 0));

  const sortedPillars = [...PILLARS].sort(
    (a, b) => (state.ratings[a.id] || 0) - (state.ratings[b.id] || 0)
  );
  const weakest = sortedPillars.slice(0, 2);
  const strongest = sortedPillars[sortedPillars.length - 1];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-[#EFE3C4] my-8 overflow-hidden">
        <div className="kente-strip h-2 w-full" />
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE3C4] no-print">
          <div className="flex items-center gap-2 text-[#3E1A5E]">
            <Lock className="w-4 h-4 text-[#B8961E]" />
            <span className="font-bold text-sm">Private Monthly Progress Report &amp; Legacy Blueprint</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3E1A5E] text-white text-xs font-semibold hover:bg-[#5A2B82] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE3C4] pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
                Outliers Zone Caribbean™ · Confidential Rank Report
              </div>
              <h2 className="font-display text-2xl font-bold text-[#3E1A5E]">
                {state.legacyBrand || 'My Family Legacy Blueprint'}
              </h2>
              <p className="text-xs text-gray-500">
                Participant: <strong>{state.participantName}</strong> · {state.institution}
              </p>
            </div>
            <div className="bg-[#FBF7EC] px-4 py-2.5 rounded-xl border border-[#DFCFA6] text-right">
              <div className="text-[11px] font-bold text-gray-500 uppercase">7 F’s Score</div>
              <div className="text-2xl font-extrabold text-[#3E1A5E]">{totalScore} / 35</div>
              <div className="text-[11px] font-semibold text-[#B8961E]">{meaning.label}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4]">
              <div className="text-[11px] font-bold uppercase text-gray-500">Strongest Foundation</div>
              <div className="text-base font-bold text-emerald-700 mt-1">
                {strongest.name} ({state.ratings[strongest.id]}/5)
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4]">
              <div className="text-[11px] font-bold uppercase text-gray-500">Areas Needing Attention</div>
              <div className="text-sm font-bold text-rose-700 mt-1">
                {weakest.map((w) => `${w.name} (${state.ratings[w.id]}/5)`).join(', ')}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4]">
              <div className="text-[11px] font-bold uppercase text-gray-500">Quality Time Remaining</div>
              <div className="text-base font-bold text-[#3E1A5E] mt-1">
                {qtrYears} Years · F.I.R.E. {state.fireData.targetFireYear}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3E1A5E]">
              My Elevator Legacy Statement
            </h3>
            <p className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/15 text-sm italic text-[#3E1A5E]">
              “{state.legacyStatement || 'Not yet defined — complete Section 1 to document your legacy statement.'}”
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3E1A5E]">
              Active 90-Day Focus Priorities
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {state.ninetyDayGoals.map((g, i) => (
                <div key={i} className="p-3 rounded-xl border border-[#EFE3C4] text-xs space-y-1">
                  <div className="font-bold text-[#B8961E]">{g.priority}</div>
                  <div className="font-semibold text-[#3E1A5E]">{g.goal || '—'}</div>
                  <div className="text-gray-500">Habit: {g.habit || '—'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[11px] text-gray-500 border-t border-[#EFE3C4] pt-4 flex items-center justify-between">
            <span>
              Confidentiality Notice: Personal responses are private to the rank and never shared with leadership.
            </span>
            <span className="font-bold text-[#3E1A5E]">I am loyal to my legacy.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
