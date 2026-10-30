import React, { useState, useEffect } from 'react';
import {
  INITIAL_BRANCHES,
  INITIAL_SERVICES,
  INITIAL_COUNTERS,
  INITIAL_TICKETS,
  INITIAL_LOGS,
  WAIT_TIME_TREND,
  HOURLY_THROUGHPUT,
} from './data/mockData.ts';
import { Ticket, Counter, ServiceCategory, Branch, QueueLogEvent } from './types.ts';
import { Header, ActiveView } from './components/Header.tsx';
import { CommandHubView } from './components/CommandHubView.tsx';
import { CustomerPassView } from './components/CustomerPassView.tsx';
import { CounterConsoleView } from './components/CounterConsoleView.tsx';
import { PublicDisplayView } from './components/PublicDisplayView.tsx';
import { NewTicketModal } from './components/NewTicketModal.tsx';
import { playQueueChime, playSoftPing } from './utils/audio.ts';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('command');
  const [branches, setBranches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [activeBranch, setActiveBranch] = useState<Branch>(INITIAL_BRANCHES[0]);
  const [services, setServices] = useState<ServiceCategory[]>(INITIAL_SERVICES);
  const [counters, setCounters] = useState<Counter[]>(INITIAL_COUNTERS);
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [logs, setLogs] = useState<QueueLogEvent[]>(INITIAL_LOGS);
  const [spotlightTicketId, setSpotlightTicketId] = useState<string>('t-106');
  const [isNewTicketModalOpen, setIsNewTicketModalOpen] = useState(false);

  // Background second-by-second timer update to keep counters active and dynamic
  useEffect(() => {
    const timer = setInterval(() => {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.status === 'waiting' || t.status === 'almost_turn') {
            return {
              ...t,
              estimatedWaitSec: Math.max(0, t.estimatedWaitSec - 1),
            };
          }
          return t;
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Log an action
  const addLog = (ticketNumber: string, action: QueueLogEvent['action'], details: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLog: QueueLogEvent = {
      id: `log-${Date.now()}`,
      timestamp: timeStr,
      ticketNumber,
      action,
      details,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 19)]);
  };

  // Issue new ticket
  const handleCreateTicket = (ticketData: {
    customerName: string;
    phone: string;
    serviceId: string;
    partySize: number;
    isPriority: boolean;
    notes?: string;
  }) => {
    const srv = services.find((s) => s.id === ticketData.serviceId);
    const prefix = srv ? srv.codePrefix : 'Q';
    const randomNum = Math.floor(100 + Math.random() * 900);
    const ticketNumber = `${prefix}-${randomNum}`;

    // Calculate initial estimated wait based on queue depth
    const existingInLine = tickets.filter(
      (t) =>
        t.serviceId === ticketData.serviceId &&
        (t.status === 'waiting' || t.status === 'almost_turn')
    ).length;
    const estWaitSec = (existingInLine + 1) * (srv ? srv.avgDurationMin : 5) * 60;

    const newTicket: Ticket = {
      id: `t-${Date.now()}`,
      number: ticketNumber,
      customerName: ticketData.customerName,
      phone: ticketData.phone,
      serviceId: ticketData.serviceId,
      partySize: ticketData.partySize,
      status: existingInLine === 0 ? 'almost_turn' : 'waiting',
      joinedAt: Date.now(),
      estimatedWaitSec: estWaitSec,
      isPriority: ticketData.isPriority,
      notes: ticketData.notes,
    };

    setTickets((prev) => [...prev, newTicket]);
    setSpotlightTicketId(newTicket.id);

    // Update service queue counter
    setServices((prev) =>
      prev.map((s) =>
        s.id === ticketData.serviceId
          ? { ...s, queueCount: s.queueCount + 1 }
          : s
      )
    );

    addLog(
      ticketNumber,
      'checked_in',
      `${ticketData.customerName} joined ${srv?.name || 'Line'} (Ticket #${ticketNumber})`
    );
  };

  // Advance ticket state (Waiting -> Almost Your Turn -> Serving -> Completed)
  const handleAdvanceState = (ticketId: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    if (ticket.status === 'waiting') {
      playSoftPing();
      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? { ...t, status: 'almost_turn', estimatedWaitSec: 90 }
            : t
        )
      );
      addLog(ticket.number, 'called', `${ticket.number} advanced to "Almost Your Turn"`);
    } else if (ticket.status === 'almost_turn') {
      // Find an available counter or pick the first matching counter
      const eligibleCounter =
        counters.find((c) => c.serviceIds.includes(ticket.serviceId)) || counters[0];

      playQueueChime();

      setCounters((prev) =>
        prev.map((c) =>
          c.id === eligibleCounter.id
            ? { ...c, currentTicketId: ticket.id, status: 'busy' }
            : c
        )
      );

      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? {
                ...t,
                status: 'serving',
                counterAssigned: eligibleCounter.code,
                serviceStartedAt: Date.now(),
                estimatedWaitSec: 0,
              }
            : t
        )
      );

      addLog(
        ticket.number,
        'serving',
        `Station ${eligibleCounter.code} called ${ticket.number} (${ticket.customerName})`
      );
    } else if (ticket.status === 'serving') {
      playSoftPing();
      // Mark as completed
      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? { ...t, status: 'completed', completedAt: Date.now() }
            : t
        )
      );

      // Free the assigned counter
      setCounters((prev) =>
        prev.map((c) =>
          c.currentTicketId === ticketId
            ? {
                ...c,
                currentTicketId: undefined,
                status: 'active',
                totalServedToday: c.totalServedToday + 1,
              }
            : c
        )
      );

      addLog(ticket.number, 'completed', `${ticket.number} completed consultation`);
    }
  };

  // Delay / Snooze ticket by 5 minutes
  const handleDelayTicket = (ticketId: string) => {
    playSoftPing();
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'delayed',
              estimatedWaitSec: t.estimatedWaitSec + 300,
            }
          : t
      )
    );
    const t = tickets.find((item) => item.id === ticketId);
    if (t) {
      addLog(t.number, 'delayed', `${t.number} requested +5m delay`);
    }
  };

  // Operator calls next ticket at specific counter
  const handleCallNextAtCounter = (counterId: string) => {
    const counter = counters.find((c) => c.id === counterId);
    if (!counter) return;

    // If currently serving, complete previous ticket
    if (counter.currentTicketId) {
      const prevTicketId = counter.currentTicketId;
      setTickets((prev) =>
        prev.map((t) =>
          t.id === prevTicketId
            ? { ...t, status: 'completed', completedAt: Date.now() }
            : t
        )
      );
    }

    // Find next eligible ticket in waiting or almost_turn
    const nextTicket = tickets.find(
      (t) =>
        (t.status === 'almost_turn' || t.status === 'waiting') &&
        counter.serviceIds.includes(t.serviceId)
    );

    if (nextTicket) {
      playQueueChime();

      setTickets((prev) =>
        prev.map((t) =>
          t.id === nextTicket.id
            ? {
                ...t,
                status: 'serving',
                counterAssigned: counter.code,
                serviceStartedAt: Date.now(),
                estimatedWaitSec: 0,
              }
            : t
        )
      );

      setCounters((prev) =>
        prev.map((c) =>
          c.id === counterId
            ? {
                ...c,
                currentTicketId: nextTicket.id,
                status: 'busy',
                totalServedToday: c.totalServedToday + (counter.currentTicketId ? 1 : 0),
              }
            : c
        )
      );

      setSpotlightTicketId(nextTicket.id);

      addLog(
        nextTicket.number,
        'serving',
        `Station ${counter.code} called next customer: ${nextTicket.number} (${nextTicket.customerName})`
      );
    } else {
      // No more tickets waiting
      setCounters((prev) =>
        prev.map((c) =>
          c.id === counterId
            ? {
                ...c,
                currentTicketId: undefined,
                status: 'active',
                totalServedToday: c.totalServedToday + (counter.currentTicketId ? 1 : 0),
              }
            : c
        )
      );
    }
  };

  // Complete consultation from Counter Console
  const handleCompleteServing = (counterId: string, ticketId: string) => {
    playSoftPing();
    const t = tickets.find((item) => item.id === ticketId);

    setTickets((prev) =>
      prev.map((item) =>
        item.id === ticketId
          ? { ...item, status: 'completed', completedAt: Date.now() }
          : item
      )
    );

    setCounters((prev) =>
      prev.map((c) =>
        c.id === counterId
          ? {
              ...c,
              currentTicketId: undefined,
              status: 'active',
              totalServedToday: c.totalServedToday + 1,
            }
          : c
      )
    );

    if (t) {
      addLog(t.number, 'completed', `Station consultation completed for ${t.number}`);
    }
  };

  // Transfer ticket to another service
  const handleTransferTicket = (ticketId: string, targetServiceId: string) => {
    playSoftPing();
    const targetService = services.find((s) => s.id === targetServiceId);

    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          const newNumber = targetService
            ? `${targetService.codePrefix}-${t.number.split('-')[1] || '888'}`
            : t.number;
          return {
            ...t,
            serviceId: targetServiceId,
            number: newNumber,
            status: 'waiting',
            counterAssigned: undefined,
            estimatedWaitSec: (targetService?.avgDurationMin || 8) * 60,
          };
        }
        return t;
      })
    );

    const t = tickets.find((item) => item.id === ticketId);
    if (t && targetService) {
      addLog(
        t.number,
        'transferred',
        `Transferred ${t.customerName} to ${targetService.name}`
      );
    }
  };

  // Mark No-Show
  const handleMarkNoShow = (ticketId: string) => {
    playSoftPing();
    const t = tickets.find((item) => item.id === ticketId);

    setTickets((prev) =>
      prev.map((item) =>
        item.id === ticketId ? { ...item, status: 'cancelled' } : item
      )
    );

    setCounters((prev) =>
      prev.map((c) =>
        c.currentTicketId === ticketId
          ? { ...c, currentTicketId: undefined, status: 'active' }
          : c
      )
    );

    if (t) {
      addLog(t.number, 'cancelled', `Ticket ${t.number} marked as No-Show`);
    }
  };

  const handleToggleCounterStatus = (counterId: string, status: Counter['status']) => {
    setCounters((prev) =>
      prev.map((c) => (c.id === counterId ? { ...c, status } : c))
    );
  };

  const handleViewMobilePass = (ticketId: string) => {
    setSpotlightTicketId(ticketId);
    setActiveView('mobile_pass');
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#dae2fd] flex flex-col selection:bg-[#6366F1]/30 selection:text-white">
      {/* Top Header conforming to Top Bar Contract */}
      <Header
        activeView={activeView}
        onViewChange={(view) => {
          playSoftPing();
          setActiveView(view);
        }}
        onOpenNewTicket={() => {
          playSoftPing();
          setIsNewTicketModalOpen(true);
        }}
      />

      {/* Main View Port Routing */}
      <main className="flex-1 flex flex-col">
        {activeView === 'command' && (
          <CommandHubView
            branches={branches}
            activeBranch={activeBranch}
            onBranchChange={setActiveBranch}
            services={services}
            counters={counters}
            tickets={tickets}
            spotlightTicketId={spotlightTicketId}
            onSelectSpotlight={setSpotlightTicketId}
            onAdvanceState={handleAdvanceState}
            onDelayTicket={handleDelayTicket}
            onViewMobilePass={handleViewMobilePass}
            onCallNextAtCounter={handleCallNextAtCounter}
            onOpenNewTicket={() => setIsNewTicketModalOpen(true)}
            logs={logs}
            waitTimeTrend={WAIT_TIME_TREND}
            throughput={HOURLY_THROUGHPUT}
          />
        )}

        {activeView === 'mobile_pass' && (
          <CustomerPassView
            tickets={tickets}
            services={services}
            counters={counters}
            activeBranch={activeBranch}
            selectedTicketId={spotlightTicketId}
            onSelectTicket={setSpotlightTicketId}
            onAdvanceState={handleAdvanceState}
            onDelayTicket={handleDelayTicket}
          />
        )}

        {activeView === 'counter_console' && (
          <CounterConsoleView
            counters={counters}
            tickets={tickets}
            services={services}
            onCallNext={handleCallNextAtCounter}
            onCompleteServing={handleCompleteServing}
            onTransferTicket={handleTransferTicket}
            onMarkNoShow={handleMarkNoShow}
            onToggleCounterStatus={handleToggleCounterStatus}
          />
        )}

        {activeView === 'public_display' && (
          <PublicDisplayView
            counters={counters}
            tickets={tickets}
            services={services}
            activeBranch={activeBranch}
            onCallNextAtCounter={handleCallNextAtCounter}
          />
        )}
      </main>

      {/* Fast Walk-In / Pass Issuance Dialog */}
      <NewTicketModal
        isOpen={isNewTicketModalOpen}
        onClose={() => setIsNewTicketModalOpen(false)}
        services={services}
        onCreateTicket={handleCreateTicket}
      />
    </div>
  );
}
