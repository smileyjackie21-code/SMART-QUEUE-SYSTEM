import React, { useState } from 'react';
import {
  Ticket,
  ServiceCategory,
  Counter,
  Branch,
  QueueLogEvent,
} from '../types.ts';
import { StatusBadge } from './StatusBadge.tsx';
import { SpotlightCard } from './SpotlightCard.tsx';
import {
  Building2,
  Users,
  Clock,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  PhoneCall,
  Search,
  Filter,
} from 'lucide-react';

interface CommandHubViewProps {
  branches: Branch[];
  activeBranch: Branch;
  onBranchChange: (branch: Branch) => void;
  services: ServiceCategory[];
  counters: Counter[];
  tickets: Ticket[];
  spotlightTicketId: string;
  onSelectSpotlight: (ticketId: string) => void;
  onAdvanceState: (ticketId: string) => void;
  onDelayTicket: (ticketId: string) => void;
  onViewMobilePass: (ticketId: string) => void;
  onCallNextAtCounter: (counterId: string) => void;
  onOpenNewTicket: () => void;
  logs: QueueLogEvent[];
  waitTimeTrend: { time: string; actual: number; predicted: number }[];
  throughput: { time: string; served: number; target: number }[];
}

export const CommandHubView: React.FC<CommandHubViewProps> = ({
  branches,
  activeBranch,
  onBranchChange,
  services,
  counters,
  tickets,
  spotlightTicketId,
  onSelectSpotlight,
  onAdvanceState,
  onDelayTicket,
  onViewMobilePass,
  onCallNextAtCounter,
  onOpenNewTicket,
  logs,
  waitTimeTrend,
  throughput,
}) => {
  const [selectedServiceFilter, setSelectedServiceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Active spotlight ticket
  const spotlightTicket =
    tickets.find((t) => t.id === spotlightTicketId) ||
    tickets.find((t) => t.status === 'almost_turn') ||
    tickets.find((t) => t.status === 'waiting') ||
    tickets[0] ||
    null;

  const spotlightService = services.find((s) => s.id === spotlightTicket?.serviceId);
  const spotlightCounter = counters.find(
    (c) => c.code === spotlightTicket?.counterAssigned
  );

  // Filtered queue tickets (excluding completed/cancelled unless searched)
  const queueTickets = tickets.filter((t) => {
    const matchesService =
      selectedServiceFilter === 'all' || t.serviceId === selectedServiceFilter;
    const matchesSearch =
      !searchQuery ||
      t.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesService && matchesSearch;
  });

  const waitingTickets = queueTickets.filter(
    (t) => t.status === 'waiting' || t.status === 'almost_turn' || t.status === 'delayed'
  );

  // Compute ahead count for spotlight ticket
  const aheadCount = spotlightTicket
    ? tickets.filter(
        (t) =>
          (t.status === 'waiting' || t.status === 'almost_turn') &&
          t.joinedAt < spotlightTicket.joinedAt &&
          t.id !== spotlightTicket.id &&
          t.serviceId === spotlightTicket.serviceId
      ).length
    : 0;

  // Aggregate stats
  const totalWaiting = tickets.filter(
    (t) => t.status === 'waiting' || t.status === 'almost_turn'
  ).length;
  const totalServing = tickets.filter((t) => t.status === 'serving').length;
  const activeCountersCount = counters.filter((c) => c.status !== 'offline').length;

  return (
    <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Welcome / Branch Overview Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center text-[#c0c1ff]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">
                {activeBranch.name}
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30 font-medium">
                Live Syncing
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {activeBranch.address} · Open today {activeBranch.openHours}
            </p>
          </div>
        </div>

        {/* Branch switcher dropdown & Quick actions */}
        <div className="flex items-center gap-3">
          <label className="text-xs text-[#94A3B8] hidden sm:inline">Hub Zone:</label>
          <select
            value={activeBranch.id}
            onChange={(e) => {
              const b = branches.find((item) => item.id === e.target.value);
              if (b) onBranchChange(b);
            }}
            className="text-xs bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-[#6366F1]"
          >
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 12-Column Responsive Fluid Grid (Desktop: 3 - 6 - 3 division) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* TIER 1: Navigation & Queue Telemetry (3 Columns)                         */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 space-y-5">
          {/* Real-time Telemetry KPI Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Total Waiting
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl font-bold text-white tabular-nums">
                  {totalWaiting}
                </span>
                <span className="text-xs text-[#F59E0B] font-medium">+2 this hr</span>
              </div>
            </div>

            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Avg Turnaround
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl font-bold text-white tabular-nums">
                  5.8<span className="text-lg">m</span>
                </span>
                <span className="text-xs text-[#34D399] font-medium">-12% SLA</span>
              </div>
            </div>

            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Active Staff
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl font-bold text-white tabular-nums">
                  {activeCountersCount}
                </span>
                <span className="text-xs text-[#94A3B8]">4 stations</span>
              </div>
            </div>

            <div className="glass-elevation-1 rounded-xl p-4 border border-slate-800">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                Customer Score
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-3xl font-bold text-white tabular-nums">
                  98.4<span className="text-sm">%</span>
                </span>
                <span className="text-xs text-[#38BDF8]">CSAT</span>
              </div>
            </div>
          </div>

          {/* Service Categories Panel */}
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Service Categories
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Select to filter active queues
                </p>
              </div>
              <button
                onClick={() => setSelectedServiceFilter('all')}
                className={`text-[11px] px-2 py-0.5 rounded transition-colors ${
                  selectedServiceFilter === 'all'
                    ? 'text-[#c0c1ff] font-semibold underline'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                Reset
              </button>
            </div>

            <div className="space-y-2">
              {services.map((srv) => {
                const isActive = selectedServiceFilter === srv.id;
                const count = tickets.filter(
                  (t) =>
                    t.serviceId === srv.id &&
                    (t.status === 'waiting' || t.status === 'almost_turn')
                ).length;

                return (
                  <button
                    key={srv.id}
                    onClick={() => setSelectedServiceFilter(srv.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      isActive
                        ? 'border-[#6366F1] bg-[#6366F1]/15 text-white shadow-[0_0_12px_rgba(99,102,241,0.2)]'
                        : 'border-slate-800/80 bg-slate-900/40 text-[#94A3B8] hover:border-slate-700 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: srv.color }}
                        />
                        <span className="text-xs font-semibold text-white">
                          {srv.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block mt-0.5 font-mono">
                        ~{srv.avgDurationMin} min avg · {srv.activeCounters} active pods
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-display font-bold text-sm text-white tabular-nums">
                        {count}
                      </span>
                      <span className="text-[10px] text-slate-500 block">in line</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Check-in Promo / Kiosk Action */}
          <div className="glass-elevation-1 rounded-2xl p-5 border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-[#6366F1]/10">
            <div className="flex items-center gap-2.5 text-[#c0c1ff] mb-1.5">
              <Zap className="w-4 h-4 text-[#c0c1ff]" />
              <h4 className="text-xs font-bold uppercase tracking-wider">
                Instant Walk-In
              </h4>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
              Issue a virtual pass for in-person visitors or assist with priority accessibility.
            </p>
            <button
              onClick={onOpenNewTicket}
              className="w-full btn-primary-glow py-2.5 px-4 text-xs font-semibold text-white rounded-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>+ Issue Digital Ticket</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TIER 2: Live Serving & Predictive Board (6 Columns)                       */}
        {/* ========================================================================= */}
        <div className="lg:col-span-6 space-y-6">
          {/* Active Serving Stations Matrix (Counters A1, A2, B1, C1) */}
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Active Serving Stations
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Live operator counter status & instant call next triggers
                </p>
              </div>
              <span className="text-xs font-mono text-[#34D399] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                {totalServing} Pods Serving
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {counters.map((cnt) => {
                const activeTicket = tickets.find((t) => t.id === cnt.currentTicketId);
                const isBusy = activeTicket && activeTicket.status === 'serving';

                return (
                  <div
                    key={cnt.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isBusy
                        ? 'border-[#10B981]/40 bg-slate-900/70 shadow-[inset_0_0_12px_rgba(16,185,129,0.1)]'
                        : 'border-slate-800 bg-slate-900/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-sm px-2 py-0.5 rounded bg-slate-800 text-white">
                          {cnt.code}
                        </span>
                        <span className="text-xs font-medium text-[#dae2fd] truncate max-w-[120px]">
                          {cnt.name.split('-')[1]?.trim() || cnt.name}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                          isBusy
                            ? 'bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {isBusy ? 'Serving' : 'Available'}
                      </span>
                    </div>

                    {isBusy && activeTicket ? (
                      <div className="mt-2 p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                        <div>
                          <span className="font-display font-bold text-base text-[#34D399] tabular-nums block">
                            {activeTicket.number}
                          </span>
                          <span className="text-[11px] text-slate-400 truncate max-w-[110px] block">
                            {activeTicket.customerName}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block uppercase">
                            Op: {cnt.operatorName.split(' ')[0]}
                          </span>
                          <span className="text-xs text-[#dae2fd] font-mono tabular-nums">
                            Active
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2 py-3 text-center text-xs text-slate-500">
                        Pod idle · Ready for next
                      </div>
                    )}

                    {/* Quick Action Button for Operator */}
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500 font-mono">
                        Served today: {cnt.totalServedToday}
                      </span>
                      <button
                        onClick={() => onCallNextAtCounter(cnt.id)}
                        className="text-xs px-2.5 py-1 rounded bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-[#c0c1ff] border border-[#6366F1]/40 transition-colors flex items-center gap-1"
                      >
                        <PhoneCall className="w-3 h-3" />
                        <span>Call Next</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Customer Milestone Spotlight */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                Live Spotlight Monitor
              </span>
              <span className="text-xs text-[#c0c1ff]">
                Click any ticket below to inspect
              </span>
            </div>

            <SpotlightCard
              ticket={spotlightTicket}
              service={spotlightService}
              counter={spotlightCounter}
              aheadCount={aheadCount}
              onAdvanceState={onAdvanceState}
              onDelayTicket={onDelayTicket}
              onViewMobilePass={onViewMobilePass}
            />
          </div>

          {/* Live Queue Roster Table */}
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Live Queue Order ({waitingTickets.length})
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Real-time progression by check-in order and priority weighting
                </p>
              </div>

              {/* Live search input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter ticket or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-900/80 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#6366F1]"
                />
              </div>
            </div>

            {/* List with 0.5rem transparent gaps between rows */}
            <div className="space-y-2">
              {waitingTickets.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  No tickets currently waiting in line.
                </div>
              ) : (
                waitingTickets.map((t, index) => {
                  const srv = services.find((s) => s.id === t.serviceId);
                  const isSelected = spotlightTicket?.id === t.id;

                  return (
                    <div
                      key={t.id}
                      onClick={() => onSelectSpotlight(t.id)}
                      className={`cursor-pointer p-3.5 rounded-xl border transition-all flex flex-wrap items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#A855F7]/60 bg-[#A855F7]/10 shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                          : 'border-slate-800/80 bg-slate-900/40 hover:bg-white/[0.03] hover:border-slate-700'
                      }`}
                    >
                      {/* Left: Position & Ticket info */}
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-xs text-slate-500 w-5 text-center">
                          #{index + 1}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm text-white tabular-nums">
                              {t.number}
                            </span>
                            <span className="text-xs text-[#dae2fd] font-medium">
                              {t.customerName}
                            </span>
                            {t.isPriority && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/40 font-medium">
                                VIP
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                            <span>{srv?.name || 'General'}</span>
                            <span>·</span>
                            <span>Party of {t.partySize}</span>
                            <span>·</span>
                            <span>
                              Wait:{' '}
                              <strong className="text-slate-300 font-mono">
                                ~{Math.ceil(t.estimatedWaitSec / 60)}m
                              </strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Status badge & Actions */}
                      <div className="flex items-center gap-2">
                        <StatusBadge status={t.status} size="sm" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdvanceState(t.id);
                          }}
                          className="text-[11px] px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                        >
                          Advance
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TIER 3: Historical Flow Analytics & Realtime Throughput (3 Columns)        */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 space-y-5">
          {/* Real-time Wait Time Curve (SVG Chart) */}
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Wait Time Flow Curve
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Actual wait vs AI predictive target
                </p>
              </div>
              <span className="text-xs font-mono text-[#38BDF8]">Today (mins)</span>
            </div>

            {/* Interactive SVG Curve */}
            <div className="pt-2">
              <svg viewBox="0 0 300 120" className="w-full h-32 overflow-visible">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid guidelines */}
                <line x1="0" y1="30" x2="300" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="65" x2="300" y2="65" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(255,255,255,0.06)" />

                {/* Predicted baseline (dashed purple) */}
                <path
                  d="M 10 90 Q 75 75, 140 35 T 290 80"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Actual Area fill */}
                <path
                  d="M 10 92 Q 60 70, 110 40 T 210 50 T 290 75 L 290 110 L 10 110 Z"
                  fill="url(#areaGrad)"
                />

                {/* Actual wait line */}
                <path
                  d="M 10 92 Q 60 70, 110 40 T 210 50 T 290 75"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                />

                {/* Data points */}
                <circle cx="110" cy="40" r="3.5" fill="#38BDF8" className="animate-pulse" />
                <circle cx="210" cy="50" r="3" fill="#38BDF8" />
                <circle cx="290" cy="75" r="4" fill="#6366F1" stroke="#fff" strokeWidth="1.5" />
              </svg>

              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>09:00</span>
                <span>11:00 (Peak: 12.1m)</span>
                <span>13:00</span>
                <span>Now (7.6m)</span>
              </div>

              <div className="flex items-center gap-4 text-[11px] mt-3 pt-3 border-t border-slate-800">
                <span className="flex items-center gap-1.5 text-[#38BDF8]">
                  <span className="w-2.5 h-0.5 bg-[#38BDF8]" /> Actual (7.6m)
                </span>
                <span className="flex items-center gap-1.5 text-[#8B5CF6]">
                  <span className="w-2.5 h-0.5 border-t border-dashed border-[#8B5CF6]" /> Target (8.0m)
                </span>
              </div>
            </div>
          </div>

          {/* Service Velocity & Hourly Throughput */}
          <div className="glass-elevation-2 rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-display font-semibold text-white">
                  Throughput Velocity
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  Hourly completed appointments
                </p>
              </div>
              <span className="text-xs font-mono text-[#34D399] font-bold">
                42 / hr
              </span>
            </div>

            <div className="space-y-2.5">
              {throughput.slice(-4).map((item, idx) => {
                const percent = Math.min(100, (item.served / 55) * 100);
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400 font-mono">{item.time}</span>
                      <span className="text-white font-mono font-medium">
                        {item.served}{' '}
                        <span className="text-slate-500">/ target {item.target}</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#6366F1] to-[#38BDF8] rounded-full transition-all duration-700"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-time System Audit Feed */}
          <div className="glass-elevation-1 rounded-2xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-display font-semibold text-white">
                Live Audit Activity
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Stream</span>
            </div>

            <div className="space-y-2.5">
              {logs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/80 text-xs"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span className="font-mono text-[#c0c1ff]">
                      {log.ticketNumber}
                    </span>
                    <span className="font-mono">{log.timestamp}</span>
                  </div>
                  <p className="text-slate-300 leading-snug">{log.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
