import React, { useState } from 'react';
import { MODULES_12_MONTH } from '../data/curriculum';
import { getMediaUrl, MEDIA_MANIFEST, YOUTUBE_EMBED_URL } from '../config/media';
import {
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Download,
  ExternalLink,
  Link2,
  PlayCircle,
  Send,
  Sparkles,
  Star,
  Target,
  Wrench,
} from 'lucide-react';

export default function SessionWorkspace({ state, onUpdate, onOpenAssessment }) {
  const [selectedMonth, setSelectedMonth] = useState(3); // Sample Lesson Module 3 by default
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [draftComment, setDraftComment] = useState('');
  const [draftRating, setDraftRating] = useState(0);

  const mod = MODULES_12_MONTH.find((m) => m.month === selectedMonth) || MODULES_12_MONTH[0];
  const currentVideo = mod.videos[activeVideoIdx] || mod.videos[0];
  const isCompleted = state.completedModules.includes(mod.month);

  const checklist = (state.moduleChecklists && state.moduleChecklists[mod.month]) || {};
  const intention = (state.intentions && state.intentions[mod.month]) || {
    action: '',
    measure: '',
    deadline: '',
  };
  const savedEval = state.moduleEvaluations && state.moduleEvaluations[mod.month];
  const readinessScore = (state.moduleReadiness && state.moduleReadiness[mod.month]) || 0;

  const actionChecklistItems = [
    `Watch "${mod.videos[0]?.title || 'Intro Video'}" & micro-lessons`,
    `Complete Start-of-Month Intention Questionnaire`,
    `Answer the Playbook reflection prompts (${mod.prompts?.length || 2} items)`,
    `Attend Live Zoom: ${mod.zoomSessions[0] || 'Monthly Coaching'}`,
    `Complete End-of-Month Readiness Check & Evaluation`,
  ];

  const toggleCheck = (idx) => {
    const nextModChecks = { ...checklist, [idx]: !checklist[idx] };
    onUpdate({
      ...state,
      moduleChecklists: { ...(state.moduleChecklists || {}), [mod.month]: nextModChecks },
    });
  };

  const updateIntention = (field, value) => {
    onUpdate({
      ...state,
      intentions: {
        ...(state.intentions || {}),
        [mod.month]: { ...intention, [field]: value },
      },
    });
  };

  const updatePromptAnswer = (idx, value) => {
    const key = `${mod.month}-${idx}`;
    onUpdate({
      ...state,
      promptAnswers: { ...(state.promptAnswers || {}), [key]: value },
    });
  };

  const setModuleReadiness = (val) => {
    onUpdate({
      ...state,
      moduleReadiness: { ...(state.moduleReadiness || {}), [mod.month]: val },
    });
  };

  const toggleModuleComplete = () => {
    const exists = state.completedModules.includes(mod.month);
    const next = exists
      ? state.completedModules.filter((m) => m !== mod.month)
      : [...state.completedModules, mod.month];
    onUpdate({ ...state, completedModules: next });
  };

  const handleEvalSubmit = (e) => {
    e.preventDefault();
    if (draftRating === 0) return;
    onUpdate({
      ...state,
      moduleEvaluations: {
        ...(state.moduleEvaluations || {}),
        [mod.month]: {
          rating: draftRating,
          comment: draftComment,
          submittedAt: new Date().toLocaleDateString(),
        },
      },
    });
  };

  const annualFireTarget = (Number(state.fireData.monthlyExpenses) || 0) * 12;
  const estimatedNestEgg = annualFireTarget * 25;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Compact Session / Module Switcher Bar (PASI style) */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-3 shadow-sm">
        <div className="flex items-center justify-between px-2 pb-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8961E]">
            12-Month Curriculum · Select Module
          </span>
          <span className="text-xs font-semibold text-gray-500">
            Progress: <strong className="text-[#3E1A5E]">{state.completedModules.length}/12 Modules</strong>
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {MODULES_12_MONTH.map((m) => {
            const active = m.month === selectedMonth;
            const done = state.completedModules.includes(m.month);
            return (
              <button
                key={m.month}
                onClick={() => {
                  setSelectedMonth(m.month);
                  setActiveVideoIdx(0);
                  setDraftRating(0);
                  setDraftComment('');
                }}
                className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#3E1A5E] text-white border-[#3E1A5E] shadow-sm'
                    : 'bg-[#FBF7EC] text-[#3E1A5E] border-[#EFE3C4] hover:border-[#B8961E]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-extrabold ${active ? 'text-[#D9B745]' : 'text-[#B8961E]'}`}>
                    M{m.month}
                  </span>
                  {done && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                  {m.quarterly && (
                    <span className="text-[9px] px-1 rounded bg-white/20 font-bold">Q</span>
                  )}
                </div>
                <div className="text-xs font-bold whitespace-nowrap max-w-[150px] truncate">
                  {m.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Replay Video Player Section (PASI Replay style) */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <div className="aspect-video rounded-xl overflow-hidden bg-[#1E142B] border border-[#DFCFA6] shadow-sm">
            <iframe
              src={YOUTUBE_EMBED_URL}
              title={currentVideo?.title || mod.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
            <div>
              <span className="font-bold text-[#3E1A5E]">Now Playing:</span> {currentVideo?.title}{' '}
              <span className="text-gray-400">({currentVideo?.duration})</span>
            </div>
            <button
              onClick={toggleModuleComplete}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold text-xs cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#3E1A5E] text-white hover:bg-[#5A2B82]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
            </button>
          </div>

          {/* Pedagogical Breakdown of the Video (PASI Replay style) */}
          <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8961E]">
                Video Pedagogical Summary · Athalyah Yisrael (Guyana)
              </span>
              <span className="text-[11px] font-semibold text-[#3E1A5E]">
                Femina Feature · Outliers Zone Caribbean™
              </span>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-xs text-gray-700">
              <div className="p-3 rounded-lg bg-white border border-[#EFE3C4] space-y-1">
                <div className="font-bold text-[#3E1A5E]">1. Why Income Alone Fails</div>
                <p className="leading-relaxed">
                  Steady revenue (Fun Park Rentals, 2015) or even paying off debt once cannot fix
                  daily cash-flow mismanagement without a structured stewardship system.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#EFE3C4] space-y-1">
                <div className="font-bold text-[#3E1A5E]">2. Ending Paycheck-to-Paycheck</div>
                <p className="leading-relaxed">
                  Launched in 2018 (and CIC Americas Finalist 2019), OZC equips employees to
                  replace financial stress with a 5-year asset &amp; retirement roadmap.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#EFE3C4] space-y-1">
                <div className="font-bold text-[#3E1A5E]">3. Workplace Wellbeing Impact</div>
                <p className="leading-relaxed">
                  As highlighted at the National Library HR Conference (2024), financially secure
                  ranks bring higher focus, lower absenteeism, and stronger retention.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Micro-Lessons Playlist */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3E1A5E]">
              Module {mod.month} Video Lessons ({mod.videos.length})
            </h3>
            <span className="text-[11px] font-semibold text-[#B8961E]">{mod.duration}</span>
          </div>
          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
            {mod.videos.map((vid, idx) => {
              const isPlaying = idx === activeVideoIdx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveVideoIdx(idx)}
                  className={`w-full flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-[#3E1A5E] text-white border-[#3E1A5E]'
                      : 'bg-[#FBF7EC] text-[#3E1A5E] border-[#EFE3C4] hover:border-[#B8961E]'
                  }`}
                >
                  <PlayCircle
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      isPlaying ? 'text-[#D9B745]' : 'text-[#3E1A5E]'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug">{vid.title}</div>
                    <div className={`text-[11px] mt-0.5 ${isPlaying ? 'text-purple-200' : 'text-gray-500'}`}>
                      Duration: {vid.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* PASI 2-Column Pedagogical Guide + Action/Evaluation Sidebar */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (2/3): Pedagogical Guide & Interactive Playbook */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#EFE3C4] p-6 sm:p-8 shadow-sm space-y-6">
          {/* Header + Download Playbook Button */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#EFE3C4] pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-100 text-[#3E1A5E] text-[11px] font-extrabold uppercase">
                  <BookOpen className="w-3 h-3" />
                  Playbook &amp; Study Guide
                </span>
                <span className="text-xs text-gray-500">
                  · Pillar: <strong>{mod.pillar}</strong> ({mod.duration})
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3E1A5E]">
                Module {mod.month} : {mod.title}
              </h1>
              <p className="text-sm text-[#5A2B82] font-medium">{mod.takeaway}</p>
            </div>

            <a
              href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.playbookPdf)}
              target="_blank"
              rel="noreferrer"
              download
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#3E1A5E] to-[#7E22CE] text-white text-xs font-bold shadow-sm hover:opacity-95"
            >
              <Download className="w-4 h-4" />
              Playbook Guide (.PDF)
            </a>
          </div>

          {/* Section 1: Pedagogical Framing & Core Teaching (PASI style) */}
          {mod.pedagogicalGuide && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#3E1A5E] text-xs font-extrabold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-bold text-base text-[#3E1A5E]">
                    Pedagogical Framing &amp; Why This Module Is Decisive
                  </h2>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed pl-0 sm:pl-8">
                  {mod.pedagogicalGuide.framing}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-[#3E1A5E] text-xs font-extrabold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-bold text-base text-[#3E1A5E]">
                    Core Concepts &amp; Practical Framework
                  </h2>
                </div>

                <div className="space-y-3 pl-0 sm:pl-8">
                  {mod.pedagogicalGuide.lessons.map((lesson, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-[#EFE3C4] bg-white shadow-2xs space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-purple-100 text-[#3E1A5E] text-[11px] font-bold">
                          2.{idx + 1}
                        </span>
                        <h3 className="font-bold text-sm text-[#3E1A5E]">{lesson.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {lesson.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Start-of-Month Intention Questionnaire */}
          <div className="p-5 rounded-2xl bg-[#FBF7EC] border border-[#DFCFA6] space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#3E1A5E] text-[#D9B745] text-xs font-extrabold flex items-center justify-center">
                3
              </span>
              <h2 className="font-bold text-base text-[#3E1A5E]">
                Start-of-Month Intention Questionnaire (5 min)
              </h2>
            </div>
            <p className="text-xs text-gray-600 pl-8">
              Choose one roadmap action for this month, how you will measure it, and your deadline.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pl-0 sm:pl-8 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-[#3E1A5E] mb-1">
                  Roadmap Action
                </label>
                <input
                  type="text"
                  value={intention.action}
                  onChange={(e) => updateIntention('action', e.target.value)}
                  placeholder="One clear action..."
                  className="w-full px-3 py-2 rounded-xl border border-[#DFCFA6] bg-white text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#3E1A5E] mb-1">
                  Success Measure
                </label>
                <input
                  type="text"
                  value={intention.measure}
                  onChange={(e) => updateIntention('measure', e.target.value)}
                  placeholder="e.g. 4x/week or GYD $..."
                  className="w-full px-3 py-2 rounded-xl border border-[#DFCFA6] bg-white text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#3E1A5E] mb-1">
                  Target Deadline
                </label>
                <input
                  type="text"
                  value={intention.deadline}
                  onChange={(e) => updateIntention('deadline', e.target.value)}
                  placeholder="e.g. End of Month"
                  className="w-full px-3 py-2 rounded-xl border border-[#DFCFA6] bg-white text-xs"
                />
              </div>
            </div>
          </div>

          {/* Step 4: Real Playbook Prompts */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-purple-100 text-[#3E1A5E] text-xs font-extrabold flex items-center justify-center">
                4
              </span>
              <h2 className="font-bold text-base text-[#3E1A5E]">
                Playbook Reflection &amp; Action Prompts (Auto-Saved)
              </h2>
            </div>

            <div className="space-y-3 pl-0 sm:pl-8">
              {(mod.prompts || []).map((promptText, i) => {
                const answerKey = `${mod.month}-${i}`;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/40 space-y-2"
                  >
                    <div className="flex items-start gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-100 text-[#3E1A5E] text-[11px] font-bold shrink-0">
                        4.{i + 1}
                      </span>
                      <h3 className="font-bold text-sm text-[#3E1A5E]">{promptText}</h3>
                    </div>
                    <textarea
                      rows={2}
                      value={(state.promptAnswers && state.promptAnswers[answerKey]) || ''}
                      onChange={(e) => updatePromptAnswer(i, e.target.value)}
                      placeholder="Write your personal blueprint response..."
                      className="w-full p-2.5 rounded-xl border border-[#DFCFA6] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 5: End-of-Module Readiness Check */}
          <div className="p-5 rounded-2xl border border-[#EFE3C4] bg-white space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple-100 text-[#3E1A5E] text-xs font-extrabold flex items-center justify-center">
                  5
                </span>
                <h2 className="font-bold text-base text-[#3E1A5E]">
                  End-of-Module Readiness Assessment (5 min)
                </h2>
              </div>
              {readinessScore > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Confidence: {readinessScore} / 5
                </span>
              )}
            </div>
            <p className="text-xs text-gray-600 pl-8">
              After completing this module, how confident are you in applying{' '}
              <strong>{mod.actionPlan}</strong> over the next 30 days?
            </p>
            <div className="flex items-center gap-2 pl-0 sm:pl-8">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setModuleReadiness(n)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                    readinessScore === n
                      ? 'bg-[#3E1A5E] text-white border-[#3E1A5E]'
                      : 'bg-[#FBF7EC] text-[#3E1A5E] border-[#DFCFA6] hover:border-[#3E1A5E]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Module 1 Quick Link to Section 1 Assessment */}
          {mod.month === 1 && (
            <div className="p-5 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase text-[#B8961E]">
                  Required Baseline Step
                </div>
                <div className="text-sm font-bold text-[#3E1A5E]">
                  Complete your 7 F’s Assessment (/35), Q.T.R. &amp; 90-Day Focus Plan
                </div>
              </div>
              <button
                onClick={onOpenAssessment}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-[#3E1A5E] text-white text-xs font-bold hover:bg-[#5A2B82] cursor-pointer"
              >
                Open 7 F’s Assessment →
              </button>
            </div>
          )}

          {/* Module 5 Integrated F.I.R.E. Calculator */}
          {mod.hasFireCalculator && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#3E1A5E] to-[#2A1042] text-white space-y-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#D9B745]" />
                <h3 className="font-display text-lg font-bold">My Family F.I.R.E. Roadmap Calculator</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-purple-200 mb-1">
                    Monthly Expenses (GYD $)
                  </label>
                  <input
                    type="number"
                    value={state.fireData.monthlyExpenses}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        fireData: { ...state.fireData, monthlyExpenses: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-purple-200 mb-1">Target F.I.R.E. Year</label>
                  <input
                    type="number"
                    value={state.fireData.targetFireYear}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        fireData: { ...state.fireData, targetFireYear: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-bold text-sm"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-black/25 p-3 rounded-xl border border-white/10">
                  <div className="text-purple-200">Required Passive Income</div>
                  <div className="text-lg font-extrabold text-[#D9B745]">
                    GYD ${(Number(state.fireData.monthlyExpenses) || 0).toLocaleString()} / mo
                  </div>
                </div>
                <div className="bg-black/25 p-3 rounded-xl border border-white/10">
                  <div className="text-purple-200">Target Asset Base (25× Annual)</div>
                  <div className="text-lg font-extrabold text-emerald-300">
                    GYD ${estimatedNestEgg.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN (1/3): PASI-Style Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          {/* Card 1: Key Frameworks & Tools */}
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8B1E24]">
              <Wrench className="w-4 h-4" />
              Key Frameworks &amp; Tools
            </div>
            <div className="flex flex-wrap gap-2">
              {['7 F’s Framework', mod.pillar, '5-Year Roadmap', mod.actionPlan].map((tag, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF7EC] border border-[#EFE3C4] text-xs font-semibold text-[#3E1A5E]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8961E]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Resources & Live Zoom Links */}
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5A2B82]">
              <Link2 className="w-4 h-4" />
              Resources &amp; Live Zoom Sessions
            </div>
            <div className="space-y-2">
              <a
                href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.curriculumPdf)}
                target="_blank"
                rel="noreferrer"
                download
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] hover:border-[#3E1A5E] text-xs font-semibold text-[#3E1A5E]"
              >
                <span>[OZC] Licensing Curriculum.pdf</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B8961E]" />
              </a>
              <a
                href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.playbookCoverPdf)}
                target="_blank"
                rel="noreferrer"
                download
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] hover:border-[#3E1A5E] text-xs font-semibold text-[#3E1A5E]"
              >
                <span>7 F’s Book &amp; Playbook Cover (.PDF)</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B8961E]" />
              </a>
              {mod.zoomSessions.map((z, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FBF7EC]/60 border border-[#EFE3C4] text-xs text-gray-700"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#B8961E] shrink-0" />
                  <span>{z}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Participant Action Checklist (Persisted per module) */}
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              <CheckSquare className="w-4 h-4" />
              Participant Action Checklist
            </div>
            <div className="space-y-2.5">
              {actionChecklistItems.map((label, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={!!checklist[idx]}
                    onChange={() => toggleCheck(idx)}
                    className="mt-0.5 rounded border-gray-300 text-[#3E1A5E] focus:ring-[#3E1A5E]"
                  />
                  <span className={checklist[idx] ? 'line-through text-gray-400' : ''}>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Card 4: Module Evaluation (Persisted per module) */}
          <form
            onSubmit={handleEvalSubmit}
            className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#3E1A5E]">
                <Sparkles className="w-4 h-4 text-[#B8961E]" />
                Module Evaluation
              </div>
              <span className="px-2 py-0.5 rounded bg-purple-100 text-[#3E1A5E] text-[10px] font-bold">
                FEEDBACK
              </span>
            </div>

            {savedEval ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <div className="font-bold">
                  Saved Evaluation: {savedEval.rating} / 5 ★
                </div>
                {savedEval.comment && <div className="italic">“{savedEval.comment}”</div>}
              </div>
            ) : (
              <>
                <p className="text-xs font-semibold text-gray-700">
                  How helpful was this module for your 5-year financial readiness?
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setDraftRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= draftRating
                              ? 'fill-[#B8961E] text-[#B8961E]'
                              : 'text-gray-300 hover:text-[#D9B745]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-[#3E1A5E]">{draftRating} / 5</span>
                </div>

                <textarea
                  rows={2}
                  value={draftComment}
                  onChange={(e) => setDraftComment(e.target.value)}
                  placeholder="Your remarks, questions, or support needed..."
                  className="w-full p-2.5 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/50 text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
                />

                <button
                  type="submit"
                  disabled={draftRating === 0}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#3E1A5E] to-[#7E22CE] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Evaluation
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
