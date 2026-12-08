import React, { useState } from 'react';
import { MODULES_12_MONTH } from '../data/curriculum';
import { getMediaUrl, MEDIA_MANIFEST, YOUTUBE_EMBED_URL } from '../config/media';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ClipboardEdit,
  Download,
  ExternalLink,
  Link2,
  PlayCircle,
  Send,
  Sparkles,
  Star,
  Video,
} from 'lucide-react';

export default function SessionWorkspace({ state, onUpdate, onOpenAssessment }) {
  const [selectedMonth, setSelectedMonth] = useState(3); // Sample Lesson Module 3 by default
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [activeStep, setActiveStep] = useState('watch'); // 'watch' | 'playbook' | 'guide' | 'wrapup'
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
    `Answer Playbook reflection prompts (${mod.prompts?.length || 2} items)`,
    `Join Live Zoom: ${mod.zoomSessions[0] || 'Monthly Coaching'}`,
    `Submit Readiness Check & Module Evaluation`,
  ];

  const steps = [
    { id: 'watch', label: '1. Watch & Resources', icon: Video },
    { id: 'playbook', label: '2. Intention & Playbook', icon: ClipboardEdit },
    { id: 'guide', label: '3. Study Guide', icon: BookOpen },
    { id: 'wrapup', label: '4. Readiness & Feedback', icon: Star },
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Compact Module Selector */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-3 shadow-sm">
        <div className="flex items-center justify-between px-2 pb-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8961E]">
            12-Month Journey · Choose Module
          </span>
          <span className="text-xs font-semibold text-gray-500">
            Completed: <strong className="text-[#3E1A5E]">{state.completedModules.length}/12</strong>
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
                  setActiveStep('watch');
                  setDraftRating(0);
                  setDraftComment('');
                }}
                className={`shrink-0 px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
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
                </div>
                <div className="text-xs font-bold whitespace-nowrap max-w-[140px] truncate">
                  {m.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Module Header + One-Thing-At-A-Time Stepper */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#3E1A5E] text-[#D9B745] text-[11px] font-bold">
                Module {mod.month} · {mod.pillar}
              </span>
              <span className="text-xs text-gray-500">{mod.duration}</span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" /> Completed
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl font-bold text-[#3E1A5E]">{mod.title}</h1>
            <p className="text-sm text-gray-600">{mod.takeaway}</p>
          </div>

          <a
            href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.playbookPdf)}
            target="_blank"
            rel="noreferrer"
            download
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FBF7EC] border border-[#DFCFA6] hover:border-[#3E1A5E] text-[#3E1A5E] text-xs font-bold"
          >
            <Download className="w-4 h-4 text-[#B8961E]" />
            Download Playbook (.PDF)
          </a>
        </div>

        {/* Focused Step Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#EFE3C4]">
          {steps.map((s) => {
            const Icon = s.icon;
            const active = activeStep === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActiveStep(s.id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#3E1A5E] text-white border-[#3E1A5E] shadow-sm'
                    : 'bg-[#FBF7EC]/70 text-[#3E1A5E] border-[#EFE3C4] hover:bg-[#FBF7EC]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#D9B745]' : 'text-[#B8961E]'}`} />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: WATCH & RESOURCES (Clean, Calm Primary View) */}
      {activeStep === 'watch' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Main Video + Brief Description */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#EFE3C4] p-5 sm:p-6 shadow-sm space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden bg-[#1E142B] border border-[#DFCFA6]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title={currentVideo?.title || mod.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div>
                <div className="text-xs font-bold uppercase text-[#B8961E]">
                  Lesson {activeVideoIdx + 1} of {mod.videos.length} · {currentVideo?.duration}
                </div>
                <h2 className="text-lg font-bold text-[#3E1A5E]">{currentVideo?.title}</h2>
              </div>

              <button
                onClick={() => setActiveStep('playbook')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E1A5E] hover:bg-[#5A2B82] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Next: Intention &amp; Playbook
                <ArrowRight className="w-4 h-4 text-[#D9B745]" />
              </button>
            </div>

            {/* Clean Link to Study Guide Page */}
            <div className="p-3.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-gray-700">
                Want the written key takeaways &amp; framework notes for this lesson?
              </span>
              <button
                onClick={() => setActiveStep('guide')}
                className="font-bold text-[#3E1A5E] hover:text-[#B8961E] underline cursor-pointer"
              >
                Open Study Guide →
              </button>
            </div>
          </div>

          {/* Right Sidebar: Upcoming Videos, Live Zoom Links & Action Checklist */}
          <div className="lg:col-span-4 space-y-5">
            {/* Upcoming Videos */}
            <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E1A5E]">
                Module Videos ({mod.videos.length})
              </div>
              <div className="space-y-2">
                {mod.videos.map((vid, idx) => {
                  const isPlaying = idx === activeVideoIdx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveVideoIdx(idx)}
                      className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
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
                        <div className={`text-[11px] ${isPlaying ? 'text-purple-200' : 'text-gray-500'}`}>
                          {vid.duration}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Zoom & Resources */}
            <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5A2B82]">
                <Link2 className="w-4 h-4" />
                Live Zoom &amp; Resources
              </div>
              <div className="space-y-2">
                {mod.zoomSessions.map((z, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] text-xs text-gray-700"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B8961E] shrink-0" />
                    <span>{z}</span>
                  </div>
                ))}
                <a
                  href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.curriculumPdf)}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-[#DFCFA6] hover:border-[#3E1A5E] text-xs font-semibold text-[#3E1A5E]"
                >
                  <span>[OZC] Licensing Curriculum.pdf</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#B8961E]" />
                </a>
              </div>
            </div>

            {/* Participant Action Checklist */}
            <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                <CheckSquare className="w-4 h-4" />
                Action Checklist
              </div>
              <div className="space-y-2">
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
                    <span className={checklist[idx] ? 'line-through text-gray-400' : ''}>
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: INTENTION & PLAYBOOK (One Focused Workspace) */}
      {activeStep === 'playbook' && (
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
              Start-of-Month Intention Questionnaire
            </h2>
            <p className="text-xs text-gray-600">
              Choose one roadmap action for this month, how you will measure it, and your deadline.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#FBF7EC] border border-[#DFCFA6]">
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

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
              Playbook Reflection Prompts (Auto-Saved)
            </h2>
            <div className="space-y-3">
              {(mod.prompts || []).map((promptText, i) => {
                const answerKey = `${mod.month}-${i}`;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/40 space-y-2"
                  >
                    <div className="font-bold text-sm text-[#3E1A5E]">
                      {i + 1}. {promptText}
                    </div>
                    <textarea
                      rows={2}
                      value={(state.promptAnswers && state.promptAnswers[answerKey]) || ''}
                      onChange={(e) => updatePromptAnswer(i, e.target.value)}
                      placeholder="Write your personal blueprint response..."
                      className="w-full p-3 rounded-xl border border-[#DFCFA6] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {mod.month === 1 && (
            <div className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/20 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold text-[#3E1A5E]">
                Ready for your full 7 F’s Score (/35), Q.T.R. &amp; 90-Day Plan?
              </div>
              <button
                onClick={onOpenAssessment}
                className="px-4 py-2 rounded-xl bg-[#3E1A5E] text-white text-xs font-bold hover:bg-[#5A2B82] cursor-pointer"
              >
                Open 7 F’s Assessment Page →
              </button>
            </div>
          )}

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

          <div className="flex justify-between pt-2 border-t border-[#EFE3C4]">
            <button
              onClick={() => setActiveStep('watch')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DFCFA6] text-xs font-bold text-[#3E1A5E] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Video
            </button>
            <button
              onClick={() => setActiveStep('wrapup')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3E1A5E] text-white text-xs font-bold cursor-pointer"
            >
              Next: Readiness &amp; Feedback <ArrowRight className="w-3.5 h-3.5 text-[#D9B745]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: STUDY GUIDE (Dedicated Clean Reading Page) */}
      {activeStep === 'guide' && (
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2 border-b border-[#EFE3C4] pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#B8961E]">
              Module {mod.month} · Pedagogical Study Guide
            </span>
            <h2 className="font-display text-2xl font-bold text-[#3E1A5E]">{mod.title}</h2>
            {mod.pedagogicalGuide && (
              <p className="text-sm text-gray-700 leading-relaxed">{mod.pedagogicalGuide.framing}</p>
            )}
          </div>

          {mod.pedagogicalGuide && (
            <div className="space-y-3">
              {mod.pedagogicalGuide.lessons.map((lesson, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/50 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-purple-100 text-[#3E1A5E] text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <h3 className="font-bold text-sm text-[#3E1A5E]">{lesson.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{lesson.body}</p>
                </div>
              ))}
            </div>
          )}

          <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-2">
            <div className="text-xs font-extrabold uppercase text-[#B8961E]">
              Featured Video Highlights · Athalyah Yisrael
            </div>
            <ul className="text-xs text-gray-700 space-y-1 list-disc list-inside">
              <li>
                <strong>Why Income Alone Fails:</strong> Steady revenue cannot fix daily cash-flow
                mismanagement without a structured stewardship system.
              </li>
              <li>
                <strong>Ending Paycheck-to-Paycheck:</strong> Equipping employees to replace
                financial stress with a 5-year asset &amp; retirement roadmap.
              </li>
              <li>
                <strong>Workplace Wellbeing:</strong> Financially secure ranks bring higher focus
                and stronger retention.
              </li>
            </ul>
          </div>

          <div className="flex justify-between pt-2 border-t border-[#EFE3C4]">
            <button
              onClick={() => setActiveStep('watch')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DFCFA6] text-xs font-bold text-[#3E1A5E] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Video
            </button>
            <button
              onClick={() => setActiveStep('playbook')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3E1A5E] text-white text-xs font-bold cursor-pointer"
            >
              Go to Intention &amp; Playbook <ArrowRight className="w-3.5 h-3.5 text-[#D9B745]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: READINESS & FEEDBACK (Clean Wrap-Up) */}
      {activeStep === 'wrapup' && (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* End-of-Module Readiness */}
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#3E1A5E]">
                End-of-Module Readiness Check
              </h2>
              {readinessScore > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  {readinessScore} / 5
                </span>
              )}
            </div>
            <p className="text-xs text-gray-600">
              After completing this module, how confident are you in applying{' '}
              <strong>{mod.actionPlan}</strong> over the next 30 days?
            </p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setModuleReadiness(n)}
                  className={`w-11 h-11 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                    readinessScore === n
                      ? 'bg-[#3E1A5E] text-white border-[#3E1A5E]'
                      : 'bg-[#FBF7EC] text-[#3E1A5E] border-[#DFCFA6] hover:border-[#3E1A5E]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#EFE3C4]">
              <button
                onClick={toggleModuleComplete}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-xs cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#B8961E] text-[#1E142B] hover:bg-[#D9B745]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
              </button>
            </div>
          </div>

          {/* Module Evaluation */}
          <form
            onSubmit={handleEvalSubmit}
            className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#3E1A5E]">
                <Sparkles className="w-4 h-4 text-[#B8961E]" />
                Module Evaluation
              </div>
              <span className="px-2 py-0.5 rounded bg-purple-100 text-[#3E1A5E] text-[10px] font-bold">
                FEEDBACK
              </span>
            </div>

            {savedEval ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <div className="font-bold">Saved Evaluation: {savedEval.rating} / 5 ★</div>
                {savedEval.comment && <div className="italic">“{savedEval.comment}”</div>}
              </div>
            ) : (
              <>
                <p className="text-xs text-gray-600">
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
                  rows={3}
                  value={draftComment}
                  onChange={(e) => setDraftComment(e.target.value)}
                  placeholder="Your remarks, questions, or support needed..."
                  className="w-full p-3 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/50 text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
                />

                <button
                  type="submit"
                  disabled={draftRating === 0}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-gradient-to-r from-[#3E1A5E] to-[#7E22CE] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Evaluation
                </button>
              </>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
