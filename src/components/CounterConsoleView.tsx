import React, { useState, useEffect } from 'react';
import { Counter, Ticket, ServiceCategory } from '../types.ts';
import { StatusBadge } from './StatusBadge.tsx';
import {
  Bell,
  CheckCircle2,
  Clock,
  User,
  Users,
  ArrowRightLeft,
  Volume2,
  AlertCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Phone,
} from 'lucide-react';
import { playQueueChime, playSoftPing } from '../utils/audio.ts';

interface CounterConsoleViewProps {
  counters: Counter[];
  tickets: Ticket[];
  services: ServiceCategory[];
  onCallNext: (counterId: string) => void;
  onCompleteServing: (counterId: string, ticketId: string) => void;
  onTransferTicket: (ticketId: string, targetServiceId: string) => void;
  onMarkNoShow: (ticketId: string) => void;
  onToggleCounterStatus: (counterId: string, status: Counter['status']) => void;
}

export const CounterConsoleView: React.FC<CounterConsoleViewProps> = ({
  counters,
  tickets,
  services,
  onCallNext,
  onCompleteServing,
  onTransferTicket,
  onMarkNoShow,
  onToggleCounterStatus,
}) => {
  const [activeCounterId, setActiveCounterId] = useState<string>(
    counters[0]?.id || 'cnt-1'
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const activeCounter = counters.find((c) => c.id === activeCounterId) || counters[0];
  const activeTicket = tickets.find((t) => t.id === activeCounter?.currentTicketId);
  const activeService = services.find((s) => s.id === activeTicket?.serviceId);

  // Tickets waiting specifically for this counter's capabilities
  const eligibleTickets = tickets.filter(
    (t) =>
      (t.status === 'waiting' || t.status === 'almost_turn') &&
      activeCounter?.serviceIds.includes(t.serviceId)
  );

  // Timer for active ticket session
  useEffect(() => {
    if (!activeTicket || activeTicket.status !== 'serving') {
      setElapsedSeconds(0);
      return;
    }

    const start = activeTicket.serviceStartedAt || Date.now();
    const updateElapsed = () => {
      setElapsedSeconds(Math.floor((Date.now() - start) / 1000));
    };

    updateElapsed();
    const timer = setInterval(updateElapsed, 1000);
    return () => clearInterval(timer);
  }, [activeTicket]);

  const formatElapsed = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleRecallSound = () => {
    playQueueChime();
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Counter Bar */}
      <div className="glass-elevation-1 rounded-2xl p-5 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center font-display font-extrabold text-xl text-white">
            {activeCounter.code}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-display font-bold text-white">
                {activeCounter.name}
              </h2>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  activeCounter.status === 'busy'
                    ? 'bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30'
                    : activeCounter.status === 'active'
                    ? 'bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/30'
                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                }`}
              >
                {activeCounter.status.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Operator: <strong className="text-white">{activeCounter.operatorName}</strong> · Assigned to:{' '}
              {activeCounter.serviceIds
                .map((id) => services.find((s) => s.id === id)?.name)
                .filter(Boolean)
                .join(', ')}
            </p>
          </div>
        </div>

        {/* Counter station switcher */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-[#94A3B8]">Select Station:</label>
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {counters.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  playSoftPing();
                  setActiveCounterId(c.id);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  c.id === activeCounterId
                    ? 'bg-[#6366F1] text-white shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Console Workspace: 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Active Serving Station Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-elevation-3 rounded-2xl p-6 md:p-7 border border-slate-700/80 space-y-6 relative overflow-hidden">
            {/* Ambient subtle glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl" />

            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs uppercase font-bold tracking-wider text-[#94A3B8]">
                Currently Serving at Station {activeCounter.code}
              </span>
              {activeTicket && (
                <span className="text-xs font-mono text-[#34D399] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  Live Session
                </span>
              )}
            </div>

            {activeTicket ? (
              <div className="space-y-6">
                {/* Big Number & Customer Details */}
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <span className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight tabular-nums">
                      {activeTicket.number}
                    </span>
                    <div className="text-lg font-semibold text-[#dae2fd] mt-1 flex items-center gap-2">
                      <User className="w-4 h-4 text-[#6366F1]" />
                      <span>{activeTicket.customerName}</span>
                    </div>
                  </div>

                  {/* Elapsed Timer Box */}
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700 text-right">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">
                      Session Elapsed
                    </span>
                    <span className="font-display font-extrabold text-3xl text-[#34D399] tabular-nums">
                      {formatElapsed(elapsedSeconds)}
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      Target: ~{activeService?.avgDurationMin || 5} mins
                    </span>
                  </div>
                </div>

                {/* Customer Metadata Pill Strip */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Contact</span>
                    <span className="text-white font-mono">{activeTicket.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Service</span>
                    <span className="text-white font-medium">
                      {activeService?.name || 'General'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Party Size</span>
                    <span className="text-white font-bold">{activeTicket.partySize} Person</span>
                  </div>
                </div>

                {activeTicket.notes && (
                  <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-[#94A3B8]">
                    <strong className="text-[#c0c1ff]">Special Notes:</strong> {activeTicket.notes}
                  </div>
                )}

                {/* Primary High-Intent Operator Actions */}
                <div className="pt-2 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Recall / Bell Sound Chime */}
                    <button
                      onClick={handleRecallSound}
                      className="py-3 px-4 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[#38BDF8]" />
                      <span>Re-Chime / Announce</span>
                    </button>

                    {/* Complete Consultation */}
                    <button
                      onClick={() => onCompleteServing(activeCounter.id, activeTicket.id)}
                      className="py-3 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#34D399] hover:to-[#10B981] shadow-[0_4px_14px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Complete & Archive</span>
                    </button>
                  </div>

                  {/* Secondary Row: Call Next / Transfer / No Show */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => onCallNext(activeCounter.id)}
                      className="btn-primary-glow py-2.5 px-3 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Call Next</span>
                    </button>

                    <button
                      onClick={() => {
                        // Transfer to specialist or diagnostics
                        const target = services.find((s) => s.id !== activeTicket.serviceId);
                        if (target) onTransferTicket(activeTicket.id, target.id);
                      }}
                      className="py-2.5 px-3 rounded-lg text-xs font-medium text-[#c0c1ff] bg-slate-800/80 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      <span>Transfer Pod</span>
                    </button>

                    <button
                      onClick={() => onMarkNoShow(activeTicket.id)}
                      className="py-2.5 px-3 rounded-lg text-xs font-medium text-[#ffb4ab] bg-red-950/30 hover:bg-red-950/50 border border-red-900/40 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>No Show</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Idle Station State */
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/70 border border-slate-700 flex items-center justify-center mx-auto text-[#c0c1ff]">
                  <Clock className="w-8 h-8 opacity-60" />
                </div>
                <div>
                  <h3 className="text-base font-display font-bold text-white">
                    Station {activeCounter.code} is Idle
                  </h3>
                  <p className="text-xs text-[#94A3B8] max-w-sm mx-auto mt-1">
                    There are {eligibleTickets.length} ticket(s) waiting for this station's services.
                  </p>
                </div>

                <button
                  onClick={() => onCallNext(activeCounter.id)}
                  disabled={eligibleTickets.length === 0}
                  className="btn-primary-glow px-6 py-3 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Bell className="w-4 h-4" />
                  <span>Call Next Customer ({eligibleTickets.length} waiting)</span>
                </button>
              </div>
            )}
          </div>

          {/* Station Daily Telemetry */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Total Served Today
              </span>
              <span className="font-display text-2xl font-bold text-white mt-1 block tabular-nums">
                {activeCounter.totalServedToday}
              </span>
            </div>
            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Avg Handle Time
              </span>
              <span className="font-display text-2xl font-bold text-[#38BDF8] mt-1 block tabular-nums">
                {Math.round(activeCounter.avgServiceTimeSec / 60)}m {activeCounter.avgServiceTimeSec % 60}s
              </span>
            </div>
            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                SLA Compliance
              </span>
              <span className="font-display text-2xl font-bold text-[#34D399] mt-1 block tabular-nums">
                97.2%
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Station Queue Queue Roster (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Eligible Queue ({eligibleTickets.length})
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Waiting for Station {activeCounter.code}
                </p>
              </div>
              <button
                onClick={() => onCallNext(activeCounter.id)}
                disabled={eligibleTickets.length === 0}
                className="text-xs px-2.5 py-1 rounded bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-[#c0c1ff] border border-[#6366F1]/40 transition-colors disabled:opacity-40"
              >
                + Call Next
              </button>
            </div>

            <div className="space-y-2">
              {eligibleTickets.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  No pending customers for this station.
                </div>
              ) : (
                eligibleTickets.map((t, index) => {
                  const srv = services.find((s) => s.id === t.serviceId);
                  return (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl border border-slate-800/80 bg-slate-900/50 hover:bg-slate-800/40 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-xs text-slate-500 w-4">
                          #{index + 1}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-white tabular-nums">
                              {t.number}
                            </span>
                            <span className="text-xs text-[#dae2fd]">
                              {t.customerName}
                            </span>
                            {t.isPriority && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#38BDF8]/15 text-[#38BDF8]">
                                VIP
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-500 block">
                            {srv?.name} · Est {Math.ceil(t.estimatedWaitSec / 60)}m
                          </span>
                        </div>
                      </div>

                      <StatusBadge status={t.status} size="sm" />
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
