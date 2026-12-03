import React from 'react';
import { PILLARS } from '../data/curriculum';
import { Clock, Compass, Flame, Sparkles, Target, Zap } from 'lucide-react';

export function getScoreMeaning(total) {
  if (total >= 30) {
    return {
      label: 'Intentional Design',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      icon: Sparkles,
      text: 'I am living by intentional design. My life and legacy are being shaped with clarity and purpose.',
    };
  }
  if (total >= 25) {
    return {
      label: 'Moderately Focused',
      badge: 'bg-amber-100 text-amber-800 border-amber-300',
      icon: Zap,
      text: 'I am moderately focused but have room to grow. A few shifts will create major transformation.',
    };
  }
  return {
    label: 'Living by Default',
    badge: 'bg-rose-100 text-rose-800 border-rose-300',
    icon: Flame,
    text: 'I am living by default, not design. This is my moment to realign, reset, and consciously rebuild my legacy.',
  };
}

export default function AssessmentClarity({ state, onUpdate }) {
  const totalScore = Object.values(state.ratings).reduce((a, b) => a + b, 0);
  const meaning = getScoreMeaning(totalScore);
  const MeaningIcon = meaning.icon;
  const qtrYears = Math.max(0, (Number(state.aspirationalLifespan) || 0) - (Number(state.currentAge) || 0));

  const setRating = (pillarId, val) => {
    onUpdate({
      ...state,
      ratings: { ...state.ratings, [pillarId]: val },
    });
  };

  const update90Day = (idx, field, value) => {
    const next = state.ninetyDayGoals.map((g, i) => (i === idx ? { ...g, [field]: value } : g));
    onUpdate({ ...state, ninetyDayGoals: next });
  };

  return (
    <div className="space-y-8">
      {/* 1. 7 F's Assessment */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE3C4] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              Section 1 · Playbook Step 1
            </span>
            <h2 className="font-display text-2xl font-bold text-[#3E1A5E]">
              The 7 F’s Assessment &amp; Clarity
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              Rate yourself honestly on a scale of 1–5 for each pillar to discover your starting point.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-[#FBF7EC] px-4 py-3 rounded-xl border border-[#EFE3C4]">
            <div className="text-right">
              <div className="text-[11px] uppercase font-bold text-gray-500">Legacy Score</div>
              <div className="text-2xl font-extrabold text-[#3E1A5E]">
                {totalScore} <span className="text-sm font-normal text-gray-400">/ 35</span>
              </div>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${meaning.badge}`}>
              <MeaningIcon className="w-3.5 h-3.5" />
              {meaning.label}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {PILLARS.map((pillar) => {
            const current = state.ratings[pillar.id] || 1;
            return (
              <div
                key={pillar.id}
                className="p-4 rounded-xl bg-[#FBF7EC]/70 border border-[#EFE3C4] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded text-white"
                      style={{ backgroundColor: pillar.color }}
                    >
                      {pillar.number}. {pillar.name}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">{pillar.subtitle}</span>
                  </div>
                  <p className="text-sm text-gray-700">{pillar.question}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      onClick={() => setRating(pillar.id, val)}
                      className={`w-10 h-10 rounded-lg font-bold text-sm transition-all cursor-pointer border ${
                        current === val
                          ? 'bg-[#3E1A5E] text-white border-[#3E1A5E] shadow-sm scale-105'
                          : 'bg-white text-gray-600 border-[#DFCFA6] hover:border-[#3E1A5E]'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/15 text-sm text-[#3E1A5E]">
          <strong>Score Meaning:</strong> {meaning.text}
        </div>
      </div>

      {/* 2. Design vs Default & Q.T.R. Calculator */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Design vs Default */}
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#3E1A5E]">
            <Compass className="w-5 h-5 text-[#B8961E]" />
            <h3 className="font-display text-lg font-bold">Living: Design or Default?</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'default', label: 'Mostly by Default', desc: 'Reacting, drifting' },
              { id: 'design', label: 'Mostly by Design', desc: 'Vision-led, intentional' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => onUpdate({ ...state, livingMode: opt.id })}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  state.livingMode === opt.id
                    ? 'bg-[#3E1A5E] text-white border-[#3E1A5E]'
                    : 'bg-[#FBF7EC] text-[#3E1A5E] border-[#EFE3C4]'
                }`}
              >
                <div className="font-bold text-sm">{opt.label}</div>
                <div className={`text-xs ${state.livingMode === opt.id ? 'text-purple-200' : 'text-gray-500'}`}>
                  {opt.desc}
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold text-[#3E1A5E]">
              ONE habit to create in the next 7 days that moves me toward Design:
            </label>
            <input
              type="text"
              value={state.habit7Days}
              onChange={(e) => onUpdate({ ...state, habit7Days: e.target.value })}
              placeholder="e.g., Auto-transfer GYD $15,000 weekly to emergency fund"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
            />
            <label className="block text-xs font-bold text-[#3E1A5E] pt-1">When will I do it?</label>
            <input
              type="text"
              value={state.habitWhen}
              onChange={(e) => onUpdate({ ...state, habitWhen: e.target.value })}
              placeholder="e.g., Every Friday at 18:00"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
            />
          </div>
        </div>

        {/* Q.T.R. Calculator */}
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#3E1A5E]">
              <Clock className="w-5 h-5 text-[#B8961E]" />
              <h3 className="font-display text-lg font-bold">Create My Q.T.R. (Quality Time Remaining)</h3>
            </div>
            <span className="text-xs font-bold bg-[#3E1A5E] text-[#D9B745] px-3 py-1 rounded-full">
              {qtrYears} Years Left
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">My Current Age</label>
              <input
                type="number"
                min="18"
                max="100"
                value={state.currentAge}
                onChange={(e) => onUpdate({ ...state, currentAge: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm font-bold text-[#3E1A5E]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Aspirational Lifespan</label>
              <input
                type="number"
                min="40"
                max="120"
                value={state.aspirationalLifespan}
                onChange={(e) => onUpdate({ ...state, aspirationalLifespan: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm font-bold text-[#3E1A5E]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#3E1A5E]">
              ONE Legacy Project I will start in my Now:
            </label>
            <input
              type="text"
              value={state.legacyProject}
              onChange={(e) => onUpdate({ ...state, legacyProject: e.target.value })}
              placeholder="What must I begin now that I would regret not starting?"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
            />
            <label className="block text-xs font-bold text-[#3E1A5E] pt-1">First step (this week):</label>
            <input
              type="text"
              value={state.firstStepThisWeek}
              onChange={(e) => onUpdate({ ...state, firstStepThisWeek: e.target.value })}
              placeholder="Concrete action within 7 days"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm"
            />
          </div>
        </div>
      </div>

      {/* 3. Rapid 90-Day Focus Plan & Elevator Legacy Statement */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-[#3E1A5E]">
          <Target className="w-5 h-5 text-[#B8961E]" />
          <h3 className="font-display text-xl font-bold">Rapid 90-Day Focus Plan &amp; Legacy Statement</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {state.ninetyDayGoals.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#B8961E]">
                Priority #{idx + 1} · {item.priority}
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                  90-Day Specific &amp; Measurable Goal
                </label>
                <textarea
                  rows={2}
                  value={item.goal}
                  onChange={(e) => update90Day(idx, 'goal', e.target.value)}
                  placeholder="Specific 90-day outcome..."
                  className="w-full px-3 py-2 rounded-lg border border-[#DFCFA6] bg-white text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                  Weekly Supporting Habit
                </label>
                <input
                  type="text"
                  value={item.habit}
                  onChange={(e) => update90Day(idx, 'habit', e.target.value)}
                  placeholder="Weekly rhythm..."
                  className="w-full px-3 py-2 rounded-lg border border-[#DFCFA6] bg-white text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <label className="block text-xs font-bold text-[#3E1A5E] mb-1.5">
            30-Second Elevator Legacy Statement (“I am building a legacy that… so that…”):
          </label>
          <textarea
            rows={2}
            value={state.legacyStatement}
            onChange={(e) => onUpdate({ ...state, legacyStatement: e.target.value })}
            placeholder="I am building a legacy that models faith, discipline, and generational wealth so that my children never have to start from zero."
            className="w-full px-4 py-3 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm italic text-[#3E1A5E]"
          />
        </div>
      </div>
    </div>
  );
}
