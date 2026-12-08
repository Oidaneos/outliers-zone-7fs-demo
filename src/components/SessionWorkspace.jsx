import React, { useState } from 'react';
import { MODULES_12_MONTH } from '../data/curriculum';
import { getMediaUrl, MEDIA_MANIFEST, YOUTUBE_EMBED_URL } from '../config/media';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  List,
  PlayCircle,
  Search,
  Send,
  Star,
} from 'lucide-react';

export default function SessionWorkspace({ state, onUpdate, onOpenAssessment }) {
  // Always start on Module 1 as requested ("Get Started -> Module 1")
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [expandedMonth, setExpandedMonth] = useState(1);
  const [lessonsOpenMobile, setLessonsOpenMobile] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  // Each module has clean sequential items: 'video-0', 'video-1', ..., 'playbook', 'guide', 'evaluation'
  const [activeItem, setActiveItem] = useState('video-0');
  const [draftRating, setDraftRating] = useState(0);
  const [draftComment, setDraftComment] = useState('');

  const mod = MODULES_12_MONTH.find((m) => m.month === selectedMonth) || MODULES_12_MONTH[0];
  const isCompleted = state.completedModules.includes(mod.month);

  const checklist = (state.moduleChecklists && state.moduleChecklists[mod.month]) || {};
  const intention = (state.intentions && state.intentions[mod.month]) || {
    action: '',
    measure: '',
    deadline: '',
  };
  const savedEval = state.moduleEvaluations && state.moduleEvaluations[mod.month];
  const readinessScore = (state.moduleReadiness && state.moduleReadiness[mod.month]) || 0;

  // Build clean sequential lesson list for a given module
  const getModuleItems = (m) => {
    const items = m.videos.map((v, idx) => ({
      id: `video-${idx}`,
      label: v.title,
      meta: v.duration,
      type: 'video',
      videoIndex: idx,
    }));
    items.push({
      id: 'playbook',
      label: `Intention & Playbook Prompts`,
      meta: '5 min',
      type: 'playbook',
    });
    items.push({
      id: 'guide',
      label: `Study Guide & Live Zoom Links`,
      meta: 'Reference',
      type: 'guide',
    });
    items.push({
      id: 'evaluation',
      label: `Readiness Check & Evaluation`,
      meta: 'Wrap-up',
      type: 'evaluation',
    });
    return items;
  };

  const currentItems = getModuleItems(mod);
  const currentItemObj = currentItems.find((it) => it.id === activeItem) || currentItems[0];
  const currentItemIndex = currentItems.findIndex((it) => it.id === currentItemObj.id);

  const selectLesson = (monthNum, itemId) => {
    setSelectedMonth(monthNum);
    setExpandedMonth(monthNum);
    setActiveItem(itemId);
    setLessonsOpenMobile(false); // Collapse menu on mobile so user focuses on 1 thing at a time
    setDraftRating(0);
    setDraftComment('');
  };

  const handleCompleteAndNext = () => {
    // Mark current item checked
    const nextModChecks = { ...checklist, [currentItemIndex]: true };
    const updatedState = {
      ...state,
      moduleChecklists: { ...(state.moduleChecklists || {}), [mod.month]: nextModChecks },
    };

    if (currentItemIndex < currentItems.length - 1) {
      onUpdate(updatedState);
      setActiveItem(currentItems[currentItemIndex + 1].id);
    } else {
      // Completed last item of the module -> mark module complete and advance if next module exists
      const completedModules = state.completedModules.includes(mod.month)
        ? state.completedModules
        : [...state.completedModules, mod.month];
      onUpdate({ ...updatedState, completedModules });
      if (mod.month < 12) {
        selectLesson(mod.month + 1, 'video-0');
      }
    }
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

  const filteredModules = MODULES_12_MONTH.filter((m) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.pillar.toLowerCase().includes(q) ||
      m.videos.some((v) => v.title.toLowerCase().includes(q))
    );
  });

  const annualFireTarget = (Number(state.fireData.monthlyExpenses) || 0) * 12;
  const estimatedNestEgg = annualFireTarget * 25;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDEBAR: Clean Accordion Course Outline (inspired by reference mobile screenshot) */}
        <aside className="lg:col-span-4 space-y-3">
          {/* Mobile Accordion Toggle Header */}
          <button
            type="button"
            onClick={() => setLessonsOpenMobile(!lessonsOpenMobile)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#2A1042] text-white font-bold text-sm shadow-sm cursor-pointer lg:cursor-default"
          >
            <span className="flex items-center gap-2 text-[#D9B745] tracking-wide uppercase text-xs font-extrabold">
              <List className="w-4 h-4" />
              Lessons ({state.completedModules.length}/12 Modules)
            </span>
            <span className="lg:hidden text-xs text-purple-200">
              {lessonsOpenMobile ? 'Hide' : 'Show'}
            </span>
          </button>

          {/* Accordion List */}
          <div className={`${lessonsOpenMobile ? 'block' : 'hidden'} lg:block space-y-2`}>
            {filteredModules.map((m) => {
              const isExpanded = expandedMonth === m.month || searchQuery.trim().length > 0;
              const modDone = state.completedModules.includes(m.month);
              const items = getModuleItems(m);
              const modChecks = (state.moduleChecklists && state.moduleChecklists[m.month]) || {};

              return (
                <div
                  key={m.month}
                  className="rounded-xl overflow-hidden border border-[#DFCFA6] bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMonth(isExpanded ? null : m.month)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs font-bold transition-colors cursor-pointer ${
                      m.month === selectedMonth
                        ? 'bg-[#3E1A5E] text-[#D9B745]'
                        : 'bg-[#2A1042] text-white hover:bg-[#3E1A5E]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {modDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      <span className="truncate">
                        Module {m.month}: {m.title}
                      </span>
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 shrink-0 text-purple-200" />
                    ) : (
                      <ChevronRight className="w-4 h-4 shrink-0 text-purple-200" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="divide-y divide-[#EFE3C4] bg-white">
                      {items.map((item, idx) => {
                        const isCurrent = m.month === selectedMonth && item.id === activeItem;
                        const itemDone = !!modChecks[idx];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectLesson(m.month, item.id)}
                            className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[#FBF7EC] text-[#3E1A5E] font-bold border-l-4 border-[#B8961E]'
                                : 'text-gray-700 hover:bg-[#FBF7EC]/60'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0 pr-2">
                              {itemDone ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              ) : item.type === 'video' ? (
                                <PlayCircle className="w-3.5 h-3.5 text-[#3E1A5E]/60 shrink-0" />
                              ) : (
                                <BookOpen className="w-3.5 h-3.5 text-[#B8961E] shrink-0" />
                              )}
                              <span className="truncate">{item.label}</span>
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Search through course (exact match to reference) */}
            <div className="relative pt-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 mt-0.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search through course..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#DFCFA6] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
              />
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN AREA: One Single Focused Lesson / Step at a Time */}
        <main className="lg:col-span-8 bg-white rounded-2xl border border-[#EFE3C4] p-5 sm:p-7 shadow-sm space-y-5">
          {/* Clean Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE3C4] pb-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8961E]">
                Module {mod.month} · {mod.pillar} · Step {currentItemIndex + 1} of {currentItems.length}
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#3E1A5E] mt-0.5">
                {currentItemObj.label}
              </h1>
            </div>

            <a
              href={getMediaUrl(MEDIA_MANIFEST.cloudFiles.playbookPdf)}
              target="_blank"
              rel="noreferrer"
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FBF7EC] border border-[#DFCFA6] hover:border-[#3E1A5E] text-[#3E1A5E] text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5 text-[#B8961E]" />
              Playbook (.PDF)
            </a>
          </div>

          {/* VIEW A: VIDEO LESSON */}
          {currentItemObj.type === 'video' && (
            <div className="space-y-4">
              <div className="aspect-video rounded-xl overflow-hidden bg-[#1E142B] border border-[#DFCFA6]">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title={currentItemObj.label}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong>Module Goal:</strong> {mod.takeaway}
              </p>
            </div>
          )}

          {/* VIEW B: INTENTION & PLAYBOOK PROMPTS */}
          {currentItemObj.type === 'playbook' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#DFCFA6] space-y-3">
                <div className="text-sm font-bold text-[#3E1A5E]">
                  Start-of-Month Intention Questionnaire
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#3E1A5E] mb-1">
                      Roadmap Action
                    </label>
                    <input
                      type="text"
                      value={intention.action}
                      onChange={(e) => updateIntention('action', e.target.value)}
                      placeholder="One clear action..."
                      className="w-full px-3 py-2 rounded-lg border border-[#DFCFA6] bg-white text-xs"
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
                      className="w-full px-3 py-2 rounded-lg border border-[#DFCFA6] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#3E1A5E] mb-1">
                      Deadline
                    </label>
                    <input
                      type="text"
                      value={intention.deadline}
                      onChange={(e) => updateIntention('deadline', e.target.value)}
                      placeholder="End of month"
                      className="w-full px-3 py-2 rounded-lg border border-[#DFCFA6] bg-white text-xs"
                    />
                  </div>
                </div>
              </div>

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
                        className="w-full p-2.5 rounded-lg border border-[#DFCFA6] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
                      />
                    </div>
                  );
                })}
              </div>

              {mod.month === 1 && (
                <div className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-bold text-[#3E1A5E]">
                    Complete your full 7 F’s Score (/35), Q.T.R. &amp; 90-Day Plan
                  </div>
                  <button
                    onClick={onOpenAssessment}
                    className="px-3.5 py-2 rounded-lg bg-[#3E1A5E] text-white text-xs font-bold cursor-pointer"
                  >
                    Open 7 F’s Assessment →
                  </button>
                </div>
              )}

              {mod.hasFireCalculator && (
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#3E1A5E] to-[#2A1042] text-white space-y-4">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#D9B745]" />
                    <h3 className="font-display text-lg font-bold">
                      My Family F.I.R.E. Roadmap Calculator
                    </h3>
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
          )}

          {/* VIEW C: STUDY GUIDE & LIVE ZOOM RESOURCES */}
          {currentItemObj.type === 'guide' && (
            <div className="space-y-5">
              {mod.pedagogicalGuide && (
                <>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {mod.pedagogicalGuide.framing}
                  </p>
                  <div className="space-y-3">
                    {mod.pedagogicalGuide.lessons.map((lesson, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-[#EFE3C4] bg-[#FBF7EC]/50 space-y-1"
                      >
                        <div className="font-bold text-sm text-[#3E1A5E]">
                          {idx + 1}. {lesson.title}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {lesson.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-2">
                <div className="text-xs font-extrabold uppercase text-[#5A2B82]">
                  Live Zoom Sessions &amp; Downloads
                </div>
                <div className="space-y-2">
                  {mod.zoomSessions.map((z, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-gray-700 bg-white p-2.5 rounded-lg border border-[#EFE3C4]"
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
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-[#DFCFA6] text-xs font-semibold text-[#3E1A5E]"
                  >
                    <span>[OZC] Licensing Curriculum.pdf</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#B8961E]" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* VIEW D: READINESS CHECK & EVALUATION */}
          {currentItemObj.type === 'evaluation' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm text-[#3E1A5E]">
                    End-of-Module Confidence Check
                  </div>
                  {readinessScore > 0 && (
                    <span className="text-xs font-bold text-emerald-700">
                      {readinessScore} / 5
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600">
                  How confident are you in applying <strong>{mod.actionPlan}</strong> over the next
                  30 days?
                </p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setModuleReadiness(n)}
                      className={`w-10 h-10 rounded-xl font-bold text-sm border cursor-pointer ${
                        readinessScore === n
                          ? 'bg-[#3E1A5E] text-white border-[#3E1A5E]'
                          : 'bg-white text-[#3E1A5E] border-[#DFCFA6]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleEvalSubmit}
                className="p-5 rounded-xl border border-[#EFE3C4] space-y-3"
              >
                <div className="font-bold text-sm text-[#3E1A5E]">Module Feedback (Optional)</div>
                {savedEval ? (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold">
                    Saved Rating: {savedEval.rating} / 5 ★
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setDraftRating(star)}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= draftRating
                                ? 'fill-[#B8961E] text-[#B8961E]'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={draftComment}
                      onChange={(e) => setDraftComment(e.target.value)}
                      placeholder="Any questions or support needed?"
                      className="w-full p-2.5 rounded-lg border border-[#DFCFA6] text-xs"
                    />
                    <button
                      type="submit"
                      disabled={draftRating === 0}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3E1A5E] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Submit Feedback
                    </button>
                  </>
                )}
              </form>
            </div>
          )}

          {/* Single Clear Primary Next Action */}
          <div className="pt-4 border-t border-[#EFE3C4] flex items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              {isCompleted ? 'Module completed ✓' : 'Follow step by step'}
            </span>
            <button
              type="button"
              onClick={handleCompleteAndNext}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3E1A5E] hover:bg-[#5A2B82] text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              {currentItemIndex < currentItems.length - 1
                ? 'Complete & Continue'
                : mod.month < 12
                ? `Finish Module ${mod.month} & Start Module ${mod.month + 1}`
                : 'Complete Module 12'}
              <ArrowRight className="w-4 h-4 text-[#D9B745]" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
