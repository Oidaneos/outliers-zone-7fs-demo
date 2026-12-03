import React from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Lock,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import { INSTITUTIONAL_PATHWAY, PILLARS } from '../data/curriculum';
import { YOUTUBE_EMBED_URL, YOUTUBE_REPLAY_URL } from '../config/media';

export default function OverviewPage({ onNavigate }) {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3E1A5E] via-[#2A1042] to-[#1E0B30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#B8961E]/50 text-[#F4D97A] text-xs font-semibold tracking-wide uppercase">
              <Award className="w-3.5 h-3.5" />
              Operational Financial Readiness · Institutional Digital Asset
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              The 7 F’s to a{' '}
              <span className="text-[#D9B745]">Financially Fulfilling Legacy™</span>
            </h1>
            <p className="text-base sm:text-lg text-purple-100/90 max-w-2xl leading-relaxed">
              Transforming Athalyah Yisrael’s Book &amp; Implementation Playbook into a unified
              digital platform for 500–1,000 ranks or employees.{' '}
              <strong className="text-white">
                Leadership is the buyer; ranks are the beneficiaries.
              </strong>
            </p>

            <blockquote className="border-l-4 border-[#B8961E] pl-4 py-1 text-sm italic text-purple-100/85">
              “I am the product of seven generations before me. My financial healing can shape the
              next seven generations that will come from me.” — Athalyah Yisrael
            </blockquote>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('participant')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B8961E] hover:bg-[#D9B745] text-[#1E142B] font-bold text-sm shadow-lg transition-all cursor-pointer"
              >
                Open Participant Playbook
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('leadership')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all cursor-pointer"
              >
                <BarChart3 className="w-4 h-4 text-[#D9B745]" />
                View Leadership Dashboard
              </button>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D9B745] font-bold">
                  Full Institutional Pathway
                </div>
                <div className="text-2xl font-extrabold mt-0.5">GYD $30M</div>
              </div>
              <span className="text-xs bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 px-2.5 py-1 rounded-full font-semibold">
                12-Month Licence
              </span>
            </div>

            <div className="space-y-3">
              {INSTITUTIONAL_PATHWAY.map((item) => (
                <div
                  key={item.phase}
                  className="bg-black/20 rounded-xl p-3.5 border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#F4D97A]">{item.phase}</span>
                    <span className="text-xs font-bold bg-white/10 px-2 py-0.5 rounded">
                      {item.cost} · {item.scope}
                    </span>
                  </div>
                  <p className="text-xs text-purple-100/80 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Founder Video / Replay */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-video rounded-xl overflow-hidden border border-[#DFCFA6] shadow-md bg-[#1E142B]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="Athalyah Yisrael — Outliers Zone Caribbean Replay"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              Featured Replay · Athalyah Yisrael
            </span>
            <h2 className="font-display text-2xl font-bold text-[#3E1A5E]">
              From Live Session to Structured Digital Asset
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every live training and Zoom reinforcement session is transformed into an interactive
              replay module paired directly with the participant’s 7 F’s Playbook, worksheets, and
              action tracker.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('participant')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E1A5E] hover:bg-[#5A2B82] text-white text-xs font-bold cursor-pointer"
              >
                Open Interactive Replay &amp; Modules
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={YOUTUBE_REPLAY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DFCFA6] bg-[#FBF7EC] text-[#3E1A5E] text-xs font-bold hover:bg-[#EFE3C4]/60"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why One Unified Platform */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#EFE3C4] p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              Platform Strategy
            </span>
            <h2 className="font-display text-2xl font-bold text-[#3E1A5E] mt-1">
              One Unified Digital Asset — Replacing Fragmented LMS &amp; Assessment Tools
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Instead of stitching together external LMS subscriptions (TalentLMS / Moodle) and
              separate survey tools (Pointerpro / Brilliant Assessments), this custom platform
              connects the 7 F’s curriculum, interactive playbook, and anonymised executive
              reporting in one branded experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Smartphone,
                title: 'Mobile-First for Shifts',
                desc: 'Designed for ~1 hour/month + 1 hour/quarter with flexible deadlines for deployed ranks.',
              },
              {
                icon: BookOpen,
                title: 'Interactive Playbook',
                desc: 'Live 7 F’s scoring, Q.T.R. calculator, 90-day focus plan, and F.I.R.E. roadmap builder.',
              },
              {
                icon: Lock,
                title: 'Privacy-First Reporting',
                desc: 'Personal responses stay confidential; small units are merged so individuals are never exposed.',
              },
              {
                icon: Users,
                title: 'Built for 500–1,000 Ranks',
                desc: 'Ready for Guyana disciplined services, government ministries, and corporate wellness.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-4 rounded-xl bg-[#FBF7EC] border border-[#EFE3C4] space-y-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#3E1A5E] text-[#D9B745] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-[#3E1A5E]">{feat.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The 7 Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B8961E]">
              The 7 F’s Framework
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3E1A5E] mt-1">
              Seven Pillars of a Financially Fulfilling Legacy™
            </h2>
          </div>
          <button
            onClick={() => onNavigate('participant')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3E1A5E] hover:text-[#B8961E] cursor-pointer"
          >
            <Target className="w-4 h-4" />
            Take the 7 F’s Assessment →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-2xl border border-[#EFE3C4] p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                    style={{ backgroundColor: pillar.color }}
                  >
                    Pillar #{pillar.number}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#B8961E]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#3E1A5E]">{pillar.name}</h3>
                <p className="text-xs font-medium text-[#B8961E] mt-0.5">{pillar.subtitle}</p>
                <p className="text-xs text-gray-600 mt-3 leading-relaxed">{pillar.question}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
