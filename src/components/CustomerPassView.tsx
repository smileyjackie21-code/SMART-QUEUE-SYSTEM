import React, { useState } from 'react';
import { Ticket, ServiceCategory, Counter, Branch } from '../types.ts';
import { StatusBadge } from './StatusBadge.tsx';
import { CountdownClock } from './CountdownClock.tsx';
import {
  QrCode,
  Bell,
  Clock,
  Compass,
  RotateCcw,
  Sparkles,
  MapPin,
  Check,
  ChevronRight,
  Shield,
  Smartphone,
  Info,
} from 'lucide-react';
import { playSoftPing } from '../utils/audio.ts';

interface CustomerPassViewProps {
  tickets: Ticket[];
  services: ServiceCategory[];
  counters: Counter[];
  activeBranch: Branch;
  selectedTicketId?: string;
  onSelectTicket: (ticketId: string) => void;
  onAdvanceState: (ticketId: string) => void;
  onDelayTicket: (ticketId: string) => void;
  onCancelTicket?: (ticketId: string) => void;
}

export const CustomerPassView: React.FC<CustomerPassViewProps> = ({
  tickets,
  services,
  counters,
  activeBranch,
  selectedTicketId,
  onSelectTicket,
  onAdvanceState,
  onDelayTicket,
}) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showQrModal, setShowQrModal] = useState(false);

  // Active ticket to view on pass
  const ticket =
    tickets.find((t) => t.id === selectedTicketId) ||
    tickets.find((t) => t.status === 'almost_turn') ||
    tickets.find((t) => t.status === 'waiting') ||
    tickets[0];

  const service = services.find((s) => s.id === ticket?.serviceId);
  const counter = counters.find((c) => c.code === ticket?.counterAssigned);

  // Position in queue
  const aheadCount = ticket
    ? tickets.filter(
        (t) =>
          (t.status === 'waiting' || t.status === 'almost_turn') &&
          t.joinedAt < ticket.joinedAt &&
          t.id !== ticket.id &&
          t.serviceId === ticket.serviceId
      ).length
    : 0;

  const isAlmostTurn = ticket?.status === 'almost_turn';
  const isServing = ticket?.status === 'serving';
  const isWaiting = ticket?.status === 'waiting';

  // Dynamic styling for pass card based on design system
  let passGlow = 'border-slate-700/80 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.45)]';
  if (isAlmostTurn) {
    passGlow =
      'border-[#A855F7]/80 shadow-[0_0_0_1px_rgba(168,85,247,0.4),0_16px_50px_-10px_rgba(168,85,247,0.35)]';
  } else if (isServing) {
    passGlow =
      'border-[#10B981]/80 shadow-[0_0_0_1px_rgba(16,185,129,0.4),0_16px_50px_-10px_rgba(16,185,129,0.3)]';
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Top Selector Bar to toggle which customer's pass is being previewed */}
      <div className="glass-elevation-1 rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Smartphone className="w-5 h-5 text-[#6366F1]" />
          <div>
            <h2 className="text-sm font-display font-semibold text-white">
              Customer Mobile Pass Simulator
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Live OLED viewport with ambient radiant state transitions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs text-[#94A3B8]">Switch Active Ticket:</label>
          <select
            value={ticket?.id || ''}
            onChange={(e) => onSelectTicket(e.target.value)}
            className="text-xs bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#6366F1]"
          >
            {tickets.map((t) => (
              <option key={t.id} value={t.id}>
                {t.number} - {t.customerName} ({t.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile Pass Centered Container */}
      {ticket ? (
        <div className="flex justify-center">
          <div className="w-full max-w-sm relative">
            {/* Ambient Background Aura Blob */}
            <div
              className={`pointer-events-none absolute -inset-4 rounded-3xl blur-2xl opacity-40 transition-all duration-700 ${
                isServing
                  ? 'bg-[#10B981]/25'
                  : isAlmostTurn
                  ? 'bg-gradient-to-r from-[#A855F7]/30 to-[#38BDF8]/30'
                  : 'bg-[#F59E0B]/20'
              }`}
            />

            {/* Handheld Device Frame / Card */}
            <div
              className={`relative rounded-[2rem] glass-elevation-3 overflow-hidden border ${passGlow} transition-all duration-500`}
            >
              {/* Phone Status Header */}
              <div className="px-6 pt-5 pb-3 flex items-center justify-between text-xs text-[#94A3B8] border-b border-white/[0.06]">
                <span className="font-mono font-medium">9:41</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400">5G</span>
                  <span className="w-4 h-2.5 rounded-sm border border-slate-400 inline-block relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bottom-0.5 after:w-2 after:bg-slate-300"></span>
                </div>
              </div>

              {/* Pass Body Content */}
              <div className="p-6 space-y-6">
                {/* Brand & Location Lockup */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] block">
                      SmartQueue Mobile Pass
                    </span>
                    <h3 className="text-base font-display font-bold text-white">
                      {activeBranch.name}
                    </h3>
                    <p className="text-[11px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#6366F1]" />
                      <span>{activeBranch.address}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      playSoftPing();
                      setNotificationsEnabled(!notificationsEnabled);
                    }}
                    title={
                      notificationsEnabled
                        ? 'SMS alerts enabled'
                        : 'Alerts muted'
                    }
                    className={`p-2 rounded-full border transition-colors ${
                      notificationsEnabled
                        ? 'bg-[#6366F1]/20 border-[#6366F1]/50 text-[#c0c1ff]'
                        : 'bg-slate-800 border-slate-700 text-slate-500'
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                  </button>
                </div>

                {/* Main Pass Box with Cutout Notch Details */}
                <div className="rounded-2xl bg-slate-900/80 border border-slate-700/60 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#94A3B8]">
                      {service?.name || 'General Consultation'}
                    </span>
                    <StatusBadge status={ticket.status} size="sm" />
                  </div>

                  {/* Primary Large Ticket Code */}
                  <div className="text-center py-2">
                    <span className="text-xs uppercase tracking-widest text-[#94A3B8] font-semibold block mb-1">
                      Your Queue Number
                    </span>
                    <div className="font-display font-extrabold text-6xl text-white tracking-tight tabular-nums">
                      {ticket.number}
                    </div>
                    <div className="text-sm font-medium text-[#c0c1ff] mt-1">
                      {ticket.customerName}
                    </div>
                  </div>

                  {/* Contextual Guidance Banner */}
                  <div
                    className={`p-3 rounded-xl text-xs leading-relaxed border ${
                      isServing
                        ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#34D399]'
                        : isAlmostTurn
                        ? 'bg-[#A855F7]/15 border-[#A855F7]/40 text-[#C084FC]'
                        : 'bg-slate-800/60 border-slate-700 text-[#dae2fd]'
                    }`}
                  >
                    {isServing ? (
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 shrink-0 text-[#34D399]" />
                        <span>
                          <strong>Proceed to Station {ticket.counterAssigned || 'A1'}.</strong> Your operator is ready to serve you now.
                        </span>
                      </div>
                    ) : isAlmostTurn ? (
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 shrink-0 animate-spin text-[#C084FC]" />
                        <span>
                          <strong>You are next in line!</strong> Please move to Waiting Bay 1 near Station {ticket.counterAssigned || 'A1'}.
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                        <span>
                          {aheadCount === 0
                            ? 'Preparing your call station...'
                            : `There are ${aheadCount} group${aheadCount > 1 ? 's' : ''} ahead of you. Feel free to wait comfortably.`}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Circular Tabular Timer Indicator */}
                  <div className="py-2 flex flex-col items-center justify-center">
                    <CountdownClock
                      totalSeconds={ticket.estimatedWaitSec}
                      initialSeconds={480}
                      size="hero"
                      showRing={true}
                      label={
                        isServing
                          ? 'In Session'
                          : isAlmostTurn
                          ? 'Next Turn'
                          : 'Est. Wait'
                      }
                    />
                  </div>

                  {/* Pass Metadata Grid */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-xs">
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        Position in Queue
                      </span>
                      <span className="font-display font-bold text-white text-sm tabular-nums">
                        {isServing ? 'Serving Now' : isAlmostTurn ? '#1 (Up Next)' : `#${aheadCount + 1}`}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] text-slate-500 block">
                        Assigned Station
                      </span>
                      <span className="font-display font-bold text-white text-sm">
                        {ticket.counterAssigned ? `Station ${ticket.counterAssigned}` : 'TBD'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Thumb-Reachable Action Triggers */}
                <div className="space-y-2.5">
                  {/* Simulate Advance state button */}
                  <button
                    onClick={() => onAdvanceState(ticket.id)}
                    className="w-full btn-primary-glow py-3 px-4 text-xs font-semibold text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {isWaiting
                        ? 'Simulate: Transition to "Almost Your Turn"'
                        : isAlmostTurn
                        ? 'Simulate: Call to Counter Station'
                        : 'Simulate: Complete Session'}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setShowQrModal(true)}
                      className="py-2.5 px-3 text-xs font-medium text-[#c0c1ff] bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>Show QR Code</span>
                    </button>

                    {!isServing && (
                      <button
                        onClick={() => onDelayTicket(ticket.id)}
                        className="py-2.5 px-3 text-xs font-medium text-[#94A3B8] hover:text-white bg-slate-800/40 hover:bg-slate-800 border border-slate-700/70 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Snooze +5 Min</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Security & Verification Footer */}
                <div className="text-center pt-2">
                  <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                    <Shield className="w-3 h-3 text-[#6366F1]" />
                    <span>Live encrypted token verified · Token #SQ-7921</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-[#94A3B8]">
          No active ticket found. Please create one to view pass.
        </div>
      )}

      {/* QR Code Modal for Counter Scanner */}
      {showQrModal && ticket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-elevation-3 rounded-2xl p-6 max-w-xs w-full text-center border border-slate-700 space-y-4">
            <h3 className="text-base font-display font-bold text-white">
              Scan Pass at Counter
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Present this optical code to station scanner or kiosk.
            </p>

            <div className="p-4 bg-white rounded-xl inline-block shadow-lg mx-auto">
              {/* High contrast SVG QR matrix simulation */}
              <svg viewBox="0 0 100 100" className="w-44 h-44 text-black">
                <rect width="100" height="100" fill="white" />
                {/* QR corner anchors */}
                <rect x="5" y="5" width="28" height="28" fill="black" />
                <rect x="9" y="9" width="20" height="20" fill="white" />
                <rect x="13" y="13" width="12" height="12" fill="black" />

                <rect x="67" y="5" width="28" height="28" fill="black" />
                <rect x="71" y="9" width="20" height="20" fill="white" />
                <rect x="75" y="13" width="12" height="12" fill="black" />

                <rect x="5" y="67" width="28" height="28" fill="black" />
                <rect x="9" y="71" width="20" height="20" fill="white" />
                <rect x="13" y="75" width="12" height="12" fill="black" />

                {/* Simulated data bits */}
                <rect x="40" y="10" width="8" height="8" fill="black" />
                <rect x="52" y="15" width="8" height="8" fill="black" />
                <rect x="40" y="25" width="12" height="8" fill="black" />
                <rect x="10" y="40" width="8" height="12" fill="black" />
                <rect x="25" y="45" width="12" height="10" fill="black" />
                <rect x="45" y="45" width="10" height="10" fill="black" />
                <rect x="65" y="40" width="8" height="12" fill="black" />
                <rect x="80" y="45" width="10" height="8" fill="black" />
                <rect x="40" y="65" width="10" height="15" fill="black" />
                <rect x="58" y="70" width="12" height="8" fill="black" />
                <rect x="75" y="65" width="12" height="12" fill="black" />
                <rect x="55" y="85" width="10" height="8" fill="black" />
                <rect x="70" y="82" width="14" height="10" fill="black" />
              </svg>
            </div>

            <div className="font-display font-bold text-lg text-white tabular-nums">
              {ticket.number}
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
