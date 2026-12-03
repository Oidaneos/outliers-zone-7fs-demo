import React, { useState } from 'react';
import { MODULES_12_MONTH } from '../data/curriculum';
import { getMediaUrl, MEDIA_MANIFEST, YOUTUBE_EMBED_URL } from '../config/media';
import {
  Calculator,
  Calendar,
  CheckCircle2,
  Circle,
  Download,
  FileText,
  PlayCircle,
  Video,
  X,
} from 'lucide-react';

export default function CurriculumModules({ state, onUpdate }) {
  const [selectedMonth, setSelectedMonth] = useState(3); // Default to Sample Lesson Module 3
  const [activeVideo, setActiveVideo] = useState(null);

  const activeModule = MODULES_12_MONTH.find((m) => m.month === selectedMonth) || MODULES_12_MONTH[0];
  const isCompleted = state.completedModules.includes(activeModule.month);

  const toggleModuleComplete = (month) => {
    const exists = state.completedModules.includes(month);
    const next = exists
      ? state.completedModules.filter((m) => m !== month)
      : [...state.completedModules, month];
    onUpdate({ ...state, completedModules: next });
  };

  const updateWorksheetNote = (month, text) => {
    onUpdate({
      ...state,
      worksheetNotes: { ...state.worksheetNotes, [month]: text },
    });
  };

  const annualFireTarget = (Number(state.fireData.monthlyExpenses) || 0) * 12;
  const estimatedNestEgg = annualFireTarget * 25; // Standard 4% rule illustration

  return (
    <div className="space-y-6">
      {/* 12-Month Timeline Strip */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              12-Month Institutional Journey
            </span>
            <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
              Select a Monthly Module (~1 hr/month + Quarterly Reinforcement)
            </h2>
          </div>
          <div className="text-xs font-semibold text-gray-500">
            Completed: <strong className="text-[#3E1A5E]">{state.completedModules.length} / 12</strong>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {MODULES_12_MONTH.map((mod) => {
            const done = state.completedModules.includes(mod.month);
            const active = mod.month === selectedMonth;
            return (
              <button
                key={mod.month}
                onClick={() => setSelectedMonth(mod.month)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative ${
                  active
                    ? 'bg-[#3E1A5E] text-white border-[#3E1A5E] shadow-md'
                    : 'bg-[#FBF7EC] hover:bg-[#EFE3C4]/60 text-[#3E1A5E] border-[#EFE3C4]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-extrabold ${active ? 'text-[#D9B745]' : 'text-[#B8961E]'}`}>
                    MONTH {mod.month}
                  </span>
                  {done ? (
                    <CheckCircle2 className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  ) : (
                    <Circle className="w-3.5 h-3.5 opacity-30" />
                  )}
                </div>
                <div className="text-xs font-bold leading-snug line-clamp-2">{mod.title}</div>
                {mod.quarterly && (
                  <span
                    className={`inline-block mt-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      active ? 'bg-white/20 text-white' : 'bg-[#3E1A5E]/10 text-[#3E1A5E]'
                    }`}
                  >
                    Quarterly Review
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Module Detail */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#EFE3C4] pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#3E1A5E] text-[#D9B745] text-xs font-bold">
                Module {activeModule.month}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FBF7EC] border border-[#DFCFA6] text-[#3E1A5E] text-xs font-semibold">
                Pillar: {activeModule.pillar}
              </span>
              <span className="text-xs text-gray-500 font-medium">{activeModule.duration}</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#3E1A5E]">{activeModule.title}</h3>
            <p className="text-sm text-gray-700">
              <strong>Participant Takeaway:</strong> {activeModule.takeaway}
            </p>
          </div>

          <button
            onClick={() => toggleModuleComplete(activeModule.month)}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-[#B8961E] text-[#1E142B] hover:bg-[#D9B745]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: Videos + Worksheets */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#B8961E] mb-3 flex items-center gap-1.5">
                <Video className="w-4 h-4" />
                Educational Micro-Lessons (Cloud OIDANEOS Ready)
              </h4>
              <div className="space-y-2.5">
                {activeModule.videos.map((vid, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] hover:border-[#3E1A5E]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <PlayCircle className="w-8 h-8 text-[#3E1A5E] shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#3E1A5E]">{vid.title}</div>
                        <div className="text-xs text-gray-500">Duration: {vid.duration}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveVideo(vid)}
                      className="px-3 py-1.5 rounded-lg bg-[#3E1A5E] text-white text-xs font-semibold hover:bg-[#5A2B82] cursor-pointer"
                    >
                      Watch
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Playbook Reflection */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#B8961E] flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Digital Playbook Worksheet Notes
              </h4>
              <textarea
                rows={4}
                value={state.worksheetNotes[activeModule.month] || ''}
                onChange={(e) => updateWorksheetNote(activeModule.month, e.target.value)}
                placeholder={`Capture your reflections and action steps for ${activeModule.title}...`}
                className="w-full p-3.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#3E1A5E]"
              />
            </div>

            {/* Month 5 F.I.R.E. Calculator */}
            {activeModule.hasFireCalculator && (
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#3E1A5E] to-[#2A1042] text-white space-y-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#D9B745]" />
                  <h4 className="font-display text-lg font-bold">
                    My Family F.I.R.E. Roadmap Calculator
                  </h4>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-purple-200 mb-1">
                      Monthly Household Expenses (GYD $)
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
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <div className="bg-black/25 p-3 rounded-xl border border-white/10">
                    <div className="text-[11px] text-purple-200">Required Passive F.I.R.E. Income</div>
                    <div className="text-lg font-extrabold text-[#D9B745]">
                      GYD ${(Number(state.fireData.monthlyExpenses) || 0).toLocaleString()} / mo
                    </div>
                    <div className="text-[11px] text-purple-300">
                      (GYD ${annualFireTarget.toLocaleString()} / yr)
                    </div>
                  </div>
                  <div className="bg-black/25 p-3 rounded-xl border border-white/10">
                    <div className="text-[11px] text-purple-200">Target Income-Producing Asset Base</div>
                    <div className="text-lg font-extrabold text-emerald-300">
                      GYD ${estimatedNestEgg.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-purple-300">25× annual expense benchmark</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Action Plan, Downloads & Live Zoom */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-4 rounded-xl bg-[#3E1A5E]/5 border border-[#3E1A5E]/15 space-y-2">
              <div className="text-xs font-extrabold uppercase text-[#3E1A5E]">Required Action Plan</div>
              <div className="text-sm font-bold text-[#8B1E24]">{activeModule.actionPlan}</div>
              <div className="text-xs text-gray-600">
                Worksheets included: {activeModule.worksheets.join(' · ')}
              </div>
            </div>

            {/* Downloads */}
            <div className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-3">
              <div className="text-xs font-extrabold uppercase text-[#B8961E]">
                Playbook Downloads (Cloud OIDANEOS)
              </div>
              {activeModule.worksheetFiles ? (
                <div className="space-y-2">
                  {activeModule.worksheetFiles.map((key) => {
                    const file = MEDIA_MANIFEST.worksheets[key];
                    return (
                      <a
                        key={key}
                        href={getMediaUrl(file)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-[#DFCFA6] hover:border-[#3E1A5E] text-xs font-semibold text-[#3E1A5E]"
                      >
                        <span>{file}</span>
                        <Download className="w-4 h-4 text-[#B8961E]" />
                      </a>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-gray-500">
                  Interactive digital worksheet above replaces paper downloads for this module.
                </p>
              )}
            </div>

            {/* Live Zoom Sessions */}
            <div className="p-4 rounded-xl bg-white border border-[#EFE3C4] space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#3E1A5E] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#B8961E]" />
                Live Zoom Reinforcement Sessions
              </div>
              <ul className="space-y-2">
                {activeModule.zoomSessions.map((session, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-700 bg-[#FBF7EC] px-3 py-2 rounded-lg border border-[#EFE3C4]"
                  >
                    {session}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Video Replay Modal (YouTube Embed) */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#EFE3C4]">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#3E1A5E] text-white">
              <div>
                <div className="text-xs text-[#D9B745] font-bold">
                  Module {activeModule.month} · Replay Player
                </div>
                <div className="font-bold text-sm">{activeVideo.title}</div>
              </div>
              <button onClick={() => setActiveVideo(null)} className="p-1 hover:bg-white/10 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#1E142B]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="px-5 py-3 bg-[#FBF7EC] border-t border-[#EFE3C4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#3E1A5E]">
              <span>
                <strong>Action Plan:</strong> {activeModule.actionPlan}
              </span>
              <span className="text-gray-500">Outliers Zone Caribbean™ Digital Replay</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
