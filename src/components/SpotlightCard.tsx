import React from 'react';
import { Ticket, ServiceCategory, Counter } from '../types.ts';
import { StatusBadge } from './StatusBadge.tsx';
import { CountdownClock } from './CountdownClock.tsx';
import {
  Clock,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  QrCode,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface SpotlightCardProps {
  ticket: Ticket | null;
  service?: ServiceCategory;
  counter?: Counter;
  aheadCount: number;
  onAdvanceState?: (ticketId: string) => void;
  onDelayTicket?: (ticketId: string) => void;
  onViewMobilePass?: (ticketId: string) => void;
  onSelectAnother?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  ticket,
  service,
  counter,
  aheadCount,
  onAdvanceState,
  onDelayTicket,
  onViewMobilePass,
  onSelectAnother,
}) => {
  if (!ticket) {
    return (
      <div className="glass-elevation-2 rounded-2xl p-6 text-center text-[#94A3B8]">
        <Clock className="w-8 h-8 mx-auto mb-2 opacity-50 text-[#8B5CF6]" />
        <p className="text-sm">No ticket selected for spotlight monitoring.</p>
        <button
          onClick={onSelectAnother}
          className="mt-3 text-xs text-[#c0c1ff] hover:underline"
        >
          Select from queue list below
        </button>
      </div>
    );
  }

  const isAlmostTurn = ticket.status === 'almost_turn';
  const isServing = ticket.status === 'serving';
  const isWaiting = ticket.status === 'waiting';

  // Dynamic styling based on design system state tokens
  let stateBorder = 'border-slate-700/60';
  let stateGlow = '';
  let ambientHalo = '';

  if (isAlmostTurn) {
    stateBorder = 'border-[#A855F7]/60';
    stateGlow = 'shadow-[0_0_0_1px_rgba(139,92,246,0.4),0_12px_40px_-10px_rgba(99,102,241,0.35)]';
    ambientHalo = 'bg-radial from-[#A855F7]/15 to-transparent';
  } else if (isServing) {
    stateBorder = 'border-[#10B981]/50';
    stateGlow = 'shadow-[0_0_0_1px_rgba(16,185,129,0.4),0_12px_40px_-10px_rgba(16,185,129,0.3)]';
    ambientHalo = 'bg-radial from-[#10B981]/15 to-transparent';
  } else if (isWaiting) {
    stateBorder = 'border-[#F59E0B]/30';
    stateGlow = 'shadow-[0_0_0_1px_rgba(245,158,11,0.2),0_8px_30px_-10px_rgba(245,158,11,0.15)]';
    ambientHalo = 'bg-radial from-[#F59E0B]/10 to-transparent';
  }

  // Milestone stages
  const steps = [
    { label: 'Check-in', done: true },
    { label: 'In Queue', done: true },
    { label: 'Approaching', done: isAlmostTurn || isServing || ticket.status === 'completed' },
    { label: 'Now Serving', done: isServing || ticket.status === 'completed' },
    { label: 'Complete', done: ticket.status === 'completed' },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl glass-elevation-3 ${stateBorder} ${stateGlow} transition-all duration-300 p-6 md:p-7`}
    >
      {/* Ambient background glow */}
      <div
        className={`pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl ${ambientHalo} opacity-60`}
      />

      {/* Top Banner Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase font-semibold tracking-wider text-[#94A3B8]">
            Active Live Monitor
          </span>
          <span className="text-slate-600">·</span>
          <span className="text-xs text-[#c0c1ff]">
            {service?.name || 'General Service'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={ticket.status} size="md" />
          {ticket.isPriority && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] font-medium">
              Priority Pass
            </span>
          )}
        </div>
      </div>

      {/* Middle Core Grid: Large Number & Timer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Ticket Number & Customer info (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div>
            <div className="text-xs text-[#94A3B8] font-medium uppercase tracking-wider mb-1">
              Live Queue Ticket
            </div>
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl md:text-6xl font-extrabold tracking-tight text-[#F8FAFC] tabular-nums">
                {ticket.number}
              </span>
              <span className="text-lg md:text-xl font-medium text-[#dae2fd]">
                {ticket.customerName}
              </span>
            </div>
          </div>

          {/* Contextual guidance message based on state */}
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-700/50 text-sm">
            {isServing ? (
              <div className="flex items-center gap-2.5 text-[#34D399]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  <strong>Now Serving at Station {ticket.counterAssigned || 'A1'}.</strong>{' '}
                  Please present your ticket to operator {counter?.operatorName || 'Staff'}.
                </span>
              </div>
            ) : isAlmostTurn ? (
              <div className="flex items-center gap-2.5 text-[#C084FC]">
                <Compass className="w-4 h-4 shrink-0 animate-spin text-[#C084FC]" />
                <span>
                  <strong>You are next in line!</strong> Please proceed to Waiting Bay 1 near Station {ticket.counterAssigned || 'A1'}.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 text-[#94A3B8]">
                <Users className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                <span>
                  {aheadCount === 0
                    ? 'Preparing your call station...'
                    : `${aheadCount} group${aheadCount > 1 ? 's' : ''} ahead of you. You may browse nearby.`}
                </span>
              </div>
            )}
          </div>

          {/* Quick telemetry chips */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8] pt-1">
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#8B5CF6]" />
              Party size: <strong className="text-[#dae2fd]">{ticket.partySize}</strong>
            </span>
            <span className="text-slate-700">·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
              Joined:{' '}
              <strong className="text-[#dae2fd]">
                {new Date(ticket.joinedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </strong>
            </span>
            {ticket.notes && (
              <>
                <span className="text-slate-700">·</span>
                <span className="truncate max-w-[200px] text-slate-400">
                  Note: {ticket.notes}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Right: Tabular Countdown Clock Ring (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
          <CountdownClock
            totalSeconds={ticket.estimatedWaitSec}
            initialSeconds={600}
            size="lg"
            showRing={true}
            label={isServing ? 'Time in Session' : isAlmostTurn ? 'Estimated Turn' : 'Estimated Wait'}
          />
          <span className="text-[12px] text-[#94A3B8] mt-2 font-mono tabular-nums">
            {isServing ? 'Active Session #A1' : aheadCount <= 1 ? 'Next to be called' : `~${Math.ceil(ticket.estimatedWaitSec / 60)} minutes remaining`}
          </span>
        </div>
      </div>

      {/* Visual Progression Milestones Bar */}
      <div className="mt-6 pt-5 border-t border-slate-800/80">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#94A3B8]">Queue Progress</span>
          <span className="text-xs text-[#c0c1ff] font-mono tabular-nums">
            {isServing ? 'Step 4 of 5 (80%)' : isAlmostTurn ? 'Step 3 of 5 (60%)' : 'Step 2 of 5 (40%)'}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col gap-1">
              <div
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  step.done
                    ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] shadow-[0_0_8px_rgba(99,102,241,0.5)]'
                    : 'bg-slate-800'
                }`}
              />
              <span
                className={`text-[11px] truncate ${
                  step.done ? 'text-[#dae2fd] font-medium' : 'text-slate-600'
                }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Controls Row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewMobilePass && onViewMobilePass(ticket.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#c0c1ff] bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg transition-colors"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Digital Mobile Pass</span>
          </button>

          {!isServing && (
            <button
              onClick={() => onDelayTicket && onDelayTicket(ticket.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-white bg-slate-800/40 hover:bg-slate-800 border border-slate-700/70 rounded-lg transition-colors"
              title="Hold spot for 5 extra minutes"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Delay +5m</span>
            </button>
          )}
        </div>

        {/* Primary Simulation / Progression Action */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onAdvanceState && onAdvanceState(ticket.id)}
            className="btn-primary-glow inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer"
          >
            <span>
              {isWaiting
                ? 'Advance to "Almost Turn"'
                : isAlmostTurn
                ? 'Call to Station Counter'
                : 'Complete Consultation'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
