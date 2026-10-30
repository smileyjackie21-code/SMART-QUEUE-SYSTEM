import React from 'react';
import { Volume2, VolumeX, Plus } from 'lucide-react';
import { isAudioEnabled, toggleAudio } from '../utils/audio.ts';

export type ActiveView = 'command' | 'mobile_pass' | 'counter_console' | 'public_display';

interface HeaderProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  onOpenNewTicket: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onViewChange,
  onOpenNewTicket,
}) => {
  const [audioOn, setAudioOn] = React.useState(isAudioEnabled());

  const handleAudioToggle = () => {
    const next = toggleAudio();
    setAudioOn(next);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-elevation-1 border-b border-white/[0.07] px-6 lg:px-8 py-3.5 flex items-center justify-between gap-8">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3 shrink-0">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onViewChange('command');
          }}
          className="text-xl font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0 hover:text-[#c0c1ff] transition-colors"
        >
          SmartQueue
        </a>
      </div>

      {/* Zone 2: 4 clean single-line text navigation links */}
      <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
        <button
          onClick={() => onViewChange('command')}
          className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
            activeView === 'command'
              ? 'text-white font-semibold'
              : 'text-[#94A3B8] hover:text-[#dae2fd]'
          }`}
        >
          Command Hub
          {activeView === 'command' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6366F1] rounded-full" />
          )}
        </button>

        <button
          onClick={() => onViewChange('mobile_pass')}
          className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
            activeView === 'mobile_pass'
              ? 'text-white font-semibold'
              : 'text-[#94A3B8] hover:text-[#dae2fd]'
          }`}
        >
          Customer Pass
          {activeView === 'mobile_pass' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6366F1] rounded-full" />
          )}
        </button>

        <button
          onClick={() => onViewChange('counter_console')}
          className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
            activeView === 'counter_console'
              ? 'text-white font-semibold'
              : 'text-[#94A3B8] hover:text-[#dae2fd]'
          }`}
        >
          Counter Console
          {activeView === 'counter_console' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6366F1] rounded-full" />
          )}
        </button>

        <button
          onClick={() => onViewChange('public_display')}
          className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
            activeView === 'public_display'
              ? 'text-white font-semibold'
              : 'text-[#94A3B8] hover:text-[#dae2fd]'
          }`}
        >
          Public Display
          {activeView === 'public_display' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6366F1] rounded-full" />
          )}
        </button>
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={handleAudioToggle}
          title={audioOn ? 'Chime sound is enabled' : 'Chime sound is muted'}
          className="p-2 text-[#94A3B8] hover:text-white rounded-lg hover:bg-slate-800/60 border border-transparent hover:border-slate-700 transition-colors"
        >
          {audioOn ? (
            <Volume2 className="w-4 h-4 text-[#38BDF8]" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        <button
          onClick={onOpenNewTicket}
          className="btn-primary-glow flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Join Queue</span>
        </button>
      </div>
    </header>
  );
};
