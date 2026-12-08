import React from 'react';
import { BookOpen, Compass, BarChart3, RotateCcw, ShieldCheck } from 'lucide-react';

export function OzcLogo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="Outliers Zone Caribbean Logo">
      <circle cx="32" cy="30" r="21" fill="none" stroke="#B8961E" strokeWidth="6" />
      <ellipse cx="32" cy="57" rx="14" ry="2.2" fill="#B8961E" />
      <circle cx="24" cy="21" r="3.5" fill="#3E1A5E" />
      <path d="M16 32 C19 25, 27 25, 29 37 L25 45 C23 36, 20 33, 16 32 Z" fill="#3E1A5E" />
      <circle cx="35" cy="14" r="3.8" fill="#3E1A5E" />
      <path d="M29 18 C32 23, 39 22, 43 17 C39 27, 36 33, 33 44 L29 44 C31 33, 31 24, 29 18 Z" fill="#3E1A5E" />
      <circle cx="42" cy="27" r="3" fill="#3E1A5E" />
      <path d="M36 33 C40 31, 45 31, 48 29 C45 35, 42 39, 39 44 L36 41 Z" fill="#3E1A5E" />
    </svg>
  );
}

export default function Navbar({ activeView, setActiveView, demoMode, onToggleDemoMode, participantName }) {
  const navItems = [
    { id: 'workspace', label: 'Training & Replays', icon: BookOpen },
    { id: 'blueprint', label: 'My 7 F’s Assessment & Blueprint', icon: Compass },
    { id: 'leadership', label: 'Leadership Analytics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#EFE3C4] no-print">
      <div className="kente-strip h-1.5 w-full" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => setActiveView('workspace')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <OzcLogo className="w-9 h-9 shrink-0" />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-sm sm:text-base text-[#3E1A5E]">
              OUTLIERS<span className="text-[#B8961E]">ZONE</span>{' '}
              <span className="hidden sm:inline font-semibold text-xs tracking-wider text-[#5A2B82]">
                LMS
              </span>
            </div>
            <div className="text-[11px] text-gray-500 font-medium">
              7 F’s Operational Financial Readiness
            </div>
          </div>
        </button>

        {/* Main Navigation */}
        <nav className="hidden md:flex items-center bg-[#FBF7EC] p-1 rounded-xl border border-[#EFE3C4]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#3E1A5E] text-white shadow-sm'
                    : 'text-[#3E1A5E]/80 hover:text-[#3E1A5E] hover:bg-white/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right User & Demo Switcher */}
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E1A5E] bg-[#FBF7EC] border border-[#EFE3C4] px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            {participantName}
          </span>
          <button
            onClick={onToggleDemoMode}
            title="Switch between Sample Rank and Fresh Start"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DFCFA6] bg-white hover:bg-[#FBF7EC] text-[11px] font-semibold text-[#3E1A5E] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#B8961E]" />
            <span className="hidden sm:inline">{demoMode === 'sample' ? 'Sample Rank' : 'Fresh Start'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex border-t border-[#EFE3C4] bg-[#FBF7EC]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold cursor-pointer ${
                isActive ? 'bg-[#3E1A5E] text-white' : 'text-[#3E1A5E]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
