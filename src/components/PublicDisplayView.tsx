import React, { useState, useEffect } from 'react';
import { Ticket, Counter, ServiceCategory, Branch } from '../types.ts';
import { StatusBadge } from './StatusBadge.tsx';
import { Volume2, Maximize2, Minimize2, Sparkles, Clock, MapPin } from 'lucide-react';
import { playQueueChime } from '../utils/audio.ts';

interface PublicDisplayViewProps {
  counters: Counter[];
  tickets: Ticket[];
  services: ServiceCategory[];
  activeBranch: Branch;
  onCallNextAtCounter?: (counterId: string) => void;
}

export const PublicDisplayView: React.FC<PublicDisplayViewProps> = ({
  counters,
  tickets,
  services,
  activeBranch,
  onCallNextAtCounter,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Upcoming tickets in queue
  const upcomingTickets = tickets
    .filter((t) => t.status === 'almost_turn' || t.status === 'waiting')
    .slice(0, 8);

  return (
    <div className="w-full min-h-[calc(100vh-65px)] bg-[#090D16] text-[#dae2fd] p-4 md:p-8 flex flex-col justify-between space-y-6">
      {/* Top Telemetry Header for Overhead Monitors */}
      <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#7C3AED] flex items-center justify-center font-display font-black text-2xl text-white shadow-[0_0_20px_rgba(99,102,241,0.5)]">
            SQ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                {activeBranch.name}
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30 font-medium">
                Live Status Board
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#6366F1]" />
              <span>{activeBranch.address}</span>
            </p>
          </div>
        </div>

        {/* Live Tabular Clock & Fullscreen Controls */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wider text-slate-500 block">
              System Time
            </span>
            <span className="font-display font-extrabold text-2xl md:text-3xl text-white font-mono tabular-nums">
              {currentTime}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => playQueueChime()}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[#38BDF8] transition-colors"
              title="Test Departure Chime"
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split: Left (NOW SERVING) | Right (UPCOMING NEXT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
        {/* ========================================================================= */}
        {/* LEFT: NOW SERVING COUNTERS (7 Columns)                                    */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 glass-elevation-3 rounded-2xl p-6 md:p-8 border border-slate-700/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-[#10B981] animate-ping" />
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                  NOW SERVING
                </h2>
              </div>
              <span className="text-xs uppercase tracking-wider text-[#34D399] font-mono">
                Proceed to Counter
              </span>
            </div>

            {/* Serving Stations 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {counters.map((cnt) => {
                const activeTicket = tickets.find((t) => t.id === cnt.currentTicketId);
                const isServing = activeTicket && activeTicket.status === 'serving';

                return (
                  <div
                    key={cnt.id}
                    className={`rounded-2xl p-5 border transition-all ${
                      isServing
                        ? 'border-[#10B981]/60 bg-slate-900/90 shadow-[0_0_24px_rgba(16,185,129,0.18)]'
                        : 'border-slate-800/80 bg-slate-900/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display font-bold text-base px-2.5 py-1 rounded-lg bg-slate-800 text-[#c0c1ff] border border-slate-700">
                        Station {cnt.code}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {cnt.name.split('-')[1]?.trim() || cnt.name}
                      </span>
                    </div>

                    {isServing && activeTicket ? (
                      <div className="py-2">
                        <div className="font-display font-black text-5xl md:text-6xl text-white tracking-tight tabular-nums drop-shadow-[0_0_16px_rgba(52,211,153,0.35)]">
                          {activeTicket.number}
                        </div>
                        <div className="text-sm font-semibold text-[#dae2fd] mt-1 truncate">
                          {activeTicket.customerName}
                        </div>
                      </div>
                    ) : (
                      <div className="py-6 text-center text-sm text-slate-500 font-mono">
                        Station Ready
                      </div>
                    )}

                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                      <span>Operator: {cnt.operatorName.split(' ')[0]}</span>
                      {onCallNextAtCounter && (
                        <button
                          onClick={() => onCallNextAtCounter(cnt.id)}
                          className="text-[11px] text-[#c0c1ff] hover:underline"
                        >
                          Next
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
            <span>Please have your physical or digital pass QR ready.</span>
            <span className="text-[#38BDF8] font-mono">Audio Announcement Active</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT: UPCOMING NEXT (5 Columns)                                          */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 glass-elevation-2 rounded-2xl p-6 md:p-8 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                UPCOMING NEXT
              </h2>
              <span className="text-xs text-[#94A3B8] font-mono">
                {upcomingTickets.length} in Waiting Bay
              </span>
            </div>

            <div className="space-y-2.5">
              {upcomingTickets.map((t, idx) => {
                const srv = services.find((s) => s.id === t.serviceId);
                const isAlmostTurn = t.status === 'almost_turn';

                return (
                  <div
                    key={t.id}
                    className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      isAlmostTurn
                        ? 'border-[#A855F7]/70 bg-[#A855F7]/15 shadow-[0_0_16px_rgba(168,85,247,0.25)]'
                        : 'border-slate-800/80 bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-xs text-slate-500 w-4">
                        #{idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-display font-bold text-xl tabular-nums ${
                              isAlmostTurn ? 'text-[#C084FC]' : 'text-white'
                            }`}
                          >
                            {t.number}
                          </span>
                          <span className="text-xs text-slate-300 font-medium truncate max-w-[120px]">
                            {t.customerName}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 block">
                          {srv?.name}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <StatusBadge status={t.status} size="sm" />
                      <span className="text-[11px] text-slate-500 block mt-0.5 font-mono">
                        ~{Math.ceil(t.estimatedWaitSec / 60)}m
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-800/80 text-center text-xs text-slate-500">
            For priority assistance or delay requests, speak to any waiting room host.
          </div>
        </div>
      </div>
    </div>
  );
};
