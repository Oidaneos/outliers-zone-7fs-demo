import React, { useState } from 'react';
import { LEADERSHIP_COHORT_DATA } from '../data/curriculum';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  EyeOff,
  Plus,
  Printer,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

export default function LeadershipDashboard() {
  const data = LEADERSHIP_COHORT_DATA;
  const [actions, setActions] = useState(data.actionTracker);
  const [newAction, setNewAction] = useState({ finding: '', action: '', owner: '', deadline: '2027-02-15' });
  const [showExecReport, setShowExecReport] = useState(false);

  const handleAddAction = (e) => {
    e.preventDefault();
    if (!newAction.action.trim()) return;
    setActions([
      ...actions,
      {
        id: Date.now(),
        finding: newAction.finding || 'Quarterly leadership review finding',
        action: newAction.action,
        owner: newAction.owner || 'Institutional Coordinator',
        deadline: newAction.deadline,
        status: 'Planned',
      },
    ]);
    setNewAction({ finding: '', action: '', owner: '', deadline: '2027-02-15' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header + Privacy Shield */}
      <div className="bg-gradient-to-r from-[#3E1A5E] to-[#2A1042] text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D9B745]">
              Executive &amp; Institutional Reporting · Anonymised Group Summary
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {data.institutionName}
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 mt-1">
              Reporting Period: <strong>{data.currentQuarter}</strong> · Designed for 500–1,000 ranks
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <button
              onClick={() => setShowExecReport(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B8961E] hover:bg-[#D9B745] text-[#1E142B] text-xs font-extrabold shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Export Executive Monthly Summary (PDF)
            </button>
            <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3 max-w-md">
              <ShieldCheck className="w-8 h-8 text-emerald-300 shrink-0" />
              <p className="text-xs text-purple-100 leading-relaxed">
                <strong>Privacy &amp; Governance Safeguard:</strong> Personal responses remain strictly
                confidential. Small units are combined or suppressed. Readiness data guides support,
                never individual job performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase">
            <span>Enrolled Ranks</span>
            <Users className="w-4 h-4 text-[#3E1A5E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#3E1A5E] mt-2">{data.enrolledRanks}</div>
          <div className="text-xs text-gray-500 mt-1">
            Initial Assess baseline: {data.initialBaselineRanks} ranks
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase">
            <span>Monthly Participation</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-700 mt-2">
            {data.activeParticipationRate}%
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Weekly check-in compliance: {data.weeklyCheckinRate}%
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase">
            <span>Cohort Readiness Score</span>
            <TrendingUp className="w-4 h-4 text-[#B8961E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#3E1A5E] mt-2">
            {data.currentScoreAvg} <span className="text-sm font-normal text-gray-400">/ 35</span>
          </div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">
            +{(data.currentScoreAvg - data.baselineScoreAvg).toFixed(1)} pts vs. Baseline ({data.baselineScoreAvg})
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase">
            <span>Top Vulnerability</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-xl font-extrabold text-rose-700 mt-2">Emergency Buffer</div>
          <div className="text-xs text-gray-500 mt-1">
            68% report stress on unexpected expenses
          </div>
        </div>
      </div>

      {/* Pillar Improvement & Stress Drivers */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              Longitudinal Comparison
            </span>
            <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
              7 F’s Cohort Averages (Baseline vs. {data.currentQuarter})
            </h2>
          </div>

          <div className="space-y-3.5">
            {data.pillarAverages.map((p) => (
              <div key={p.name} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#3E1A5E]">
                  <span>{p.name}</span>
                  <span>
                    Baseline: {p.baseline}/5 →{' '}
                    <span className="text-emerald-700">Now: {p.current}/5</span>
                  </span>
                </div>
                <div className="h-3 bg-[#FBF7EC] rounded-full overflow-hidden border border-[#EFE3C4] relative">
                  <div
                    className="h-full bg-[#DFCFA6] absolute left-0 top-0"
                    style={{ width: `${(p.baseline / 5) * 100}%` }}
                  />
                  <div
                    className="h-full bg-[#3E1A5E] rounded-full relative opacity-85"
                    style={{ width: `${(p.current / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
            <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
              Primary Financial Stress Drivers
            </h2>
            <div className="space-y-3">
              {data.stressDrivers.map((s) => (
                <div key={s.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>{s.label}</span>
                    <span className="font-bold text-[#8B1E24]">{s.pct}%</span>
                  </div>
                  <div className="h-2.5 bg-[#FBF7EC] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8B1E24] rounded-full"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rank Level Comparison with Privacy Suppression */}
          <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#3E1A5E]">
                Readiness by Rank Level
              </h3>
              <span className="text-[11px] font-semibold text-gray-500">Min group n ≥ 15</span>
            </div>
            <div className="space-y-2">
              {data.rankComparison.map((r) => (
                <div
                  key={r.group}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] text-xs"
                >
                  <span className="font-bold text-[#3E1A5E]">{r.group}</span>
                  {r.avgScore !== null ? (
                    <span className="font-bold text-emerald-700">
                      {r.avgScore}/35 ({r.trend})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-gray-500 italic">
                      <EyeOff className="w-3.5 h-3.5" />
                      {r.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quarterly Leadership Action Tracker */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
            Quarterly Governance
          </span>
          <h2 className="font-display text-xl font-bold text-[#3E1A5E]">
            Leadership Action Tracker (Findings → Responsible Owner → Deadline)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EFE3C4] text-gray-500 uppercase">
                <th className="py-2.5 pr-4">Evidence Finding</th>
                <th className="py-2.5 pr-4">Agreed Institutional Action</th>
                <th className="py-2.5 pr-4">Owner</th>
                <th className="py-2.5 pr-4">Deadline</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE3C4]">
              {actions.map((a) => (
                <tr key={a.id}>
                  <td className="py-3 pr-4 text-gray-700">{a.finding}</td>
                  <td className="py-3 pr-4 font-bold text-[#3E1A5E]">{a.action}</td>
                  <td className="py-3 pr-4 text-gray-600">{a.owner}</td>
                  <td className="py-3 pr-4 font-mono text-gray-600">{a.deadline}</td>
                  <td className="py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                        a.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : a.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-purple-100 text-[#3E1A5E]'
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddAction} className="grid sm:grid-cols-4 gap-3 pt-2 border-t border-[#EFE3C4]">
          <input
            type="text"
            placeholder="New action based on findings..."
            value={newAction.action}
            onChange={(e) => setNewAction({ ...newAction, action: e.target.value })}
            className="sm:col-span-2 px-3 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-xs"
          />
          <input
            type="text"
            placeholder="Person responsible"
            value={newAction.owner}
            onChange={(e) => setNewAction({ ...newAction, owner: e.target.value })}
            className="px-3 py-2 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC]/50 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#3E1A5E] text-white text-xs font-bold hover:bg-[#5A2B82] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Assign Action
          </button>
        </form>
      </div>

      {/* Renewal Process */}
      <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-[#3E1A5E]">
          <CalendarClock className="w-5 h-5 text-[#B8961E]" />
          <h2 className="font-display text-xl font-bold">Annual Licence Renewal Process</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.renewalTimeline.map((step) => (
            <div key={step.window} className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-1.5">
              <div className="text-xs font-extrabold text-[#3E1A5E]">{step.window}</div>
              <p className="text-xs text-gray-600 leading-relaxed">{step.action}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Monthly Summary Modal (Print / PDF) */}
      {showExecReport && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-[#EFE3C4] my-8 overflow-hidden">
            <div className="kente-strip h-2 w-full" />
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE3C4] no-print">
              <span className="font-bold text-sm text-[#3E1A5E]">
                Executive Monthly Group Summary · Ready for Board / Ministry Review
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3E1A5E] text-white text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={() => setShowExecReport(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            <div className="p-6 sm:p-8 space-y-5 text-xs">
              <div className="flex justify-between items-start border-b border-[#EFE3C4] pb-4">
                <div>
                  <div className="font-bold uppercase text-[#B8961E]">
                    Outliers Zone Caribbean™ · Institutional Readiness Brief
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#3E1A5E] mt-1">
                    {data.institutionName}
                  </h3>
                  <div className="text-gray-500 mt-0.5">
                    Period: {data.currentQuarter} · Respondents: {data.enrolledRanks} ranks ({data.activeParticipationRate}% active)
                  </div>
                </div>
                <div className="text-right bg-[#FBF7EC] px-3 py-2 rounded-xl border border-[#DFCFA6]">
                  <div className="text-[10px] uppercase font-bold text-gray-500">Cohort Avg</div>
                  <div className="text-xl font-extrabold text-[#3E1A5E]">{data.currentScoreAvg}/35</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <strong>What this report can and cannot tell us:</strong> Shows aggregated cohort readiness,
                participation, and common financial stress drivers. Personal responses remain confidential;
                units under 15 ranks are suppressed.
              </div>
              <div className="space-y-2">
                <div className="font-extrabold uppercase text-[#3E1A5E]">
                  Agreed Leadership Actions
                </div>
                {actions.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] flex justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#3E1A5E]">{a.action}</div>
                      <div className="text-gray-500">Owner: {a.owner} · Due: {a.deadline}</div>
                    </div>
                    <span className="font-bold text-[#B8961E] shrink-0">{a.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
