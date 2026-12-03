import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import SessionWorkspace from './components/SessionWorkspace';
import ParticipantPortal from './components/ParticipantPortal';
import LeadershipDashboard from './components/LeadershipDashboard';
import { EMPTY_PARTICIPANT_STATE, SAMPLE_PARTICIPANT_STATE } from './data/curriculum';

const STORAGE_KEY = 'ozc_7fs_demo_state_v1';

export default function App() {
  const [activeView, setActiveView] = useState('workspace');
  const [demoMode, setDemoMode] = useState('sample');
  const [participantState, setParticipantState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return SAMPLE_PARTICIPANT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(participantState));
    } catch {
      // ignore storage errors
    }
  }, [participantState]);

  const handleToggleDemoMode = () => {
    if (demoMode === 'sample') {
      setDemoMode('fresh');
      setParticipantState(EMPTY_PARTICIPANT_STATE);
    } else {
      setDemoMode('sample');
      setParticipantState(SAMPLE_PARTICIPANT_STATE);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EC]">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        demoMode={demoMode}
        onToggleDemoMode={handleToggleDemoMode}
        participantName={participantState.participantName}
      />

      <main className="flex-1">
        {activeView === 'workspace' && (
          <SessionWorkspace
            state={participantState}
            onUpdate={setParticipantState}
            onOpenAssessment={() => setActiveView('blueprint')}
          />
        )}
        {activeView === 'blueprint' && (
          <ParticipantPortal state={participantState} onUpdate={setParticipantState} />
        )}
        {activeView === 'leadership' && <LeadershipDashboard />}
      </main>

      <footer className="bg-[#2A1042] text-purple-200 py-5 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <strong className="text-white">Outliers Zone Caribbean™</strong> · Digital Learning &amp; Financial Readiness Platform
          </div>
          <div className="text-purple-300">
            © {new Date().getFullYear()} Athalyah Yisrael · Powered by OIDANEOS
          </div>
        </div>
      </footer>
    </div>
  );
}
