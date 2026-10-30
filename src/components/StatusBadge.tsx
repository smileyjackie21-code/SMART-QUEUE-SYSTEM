import React from 'react';
import { TicketStatus } from '../types.ts';

interface StatusBadgeProps {
  status: TicketStatus;
  size?: 'sm' | 'md' | 'lg';
  showPulse?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showPulse = true,
}) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 tracking-wide',
    md: 'text-xs px-2.5 py-1 tracking-wide',
    lg: 'text-sm px-3.5 py-1.5 tracking-wide font-medium',
  }[size];

  switch (status) {
    case 'almost_turn':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-[#C084FC] border border-[#a855f7]/50 bg-[#a855f7]/15 shadow-[0_0_12px_rgba(168,85,247,0.25)]`}
        >
          {showPulse && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C084FC] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A855F7]"></span>
            </span>
          )}
          Almost Your Turn
        </span>
      );

    case 'serving':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-[#34D399] border border-[#10B981]/40 bg-[#10B981]/15 shadow-[inset_0_0_12px_rgba(16,185,129,0.3)]`}
        >
          {showPulse && (
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
            </span>
          )}
          Now Serving
        </span>
      );

    case 'waiting':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-[#FBBF24] border border-[#F59E0B]/25 bg-[#F59E0B]/10 shadow-[0_0_8px_rgba(245,158,11,0.12)]`}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F59E0B]/70"></span>
          Waiting in Line
        </span>
      );

    case 'delayed':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-[#94A3B8] border border-slate-700 bg-slate-800/40`}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-400"></span>
          Delayed (+5m)
        </span>
      );

    case 'completed':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-slate-300 border border-slate-700 bg-slate-800/50`}
        >
          Completed
        </span>
      );

    case 'cancelled':
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeClasses} text-[#ffb4ab] border border-[#93000a]/40 bg-[#93000a]/20`}
        >
          Cancelled
        </span>
      );

    default:
      return null;
  }
};
