import { ServiceCategory, Counter, Ticket, Branch, QueueLogEvent } from '../types.ts';

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: 'br-central',
    name: 'Metropolitan Central Hub',
    address: '420 Tech Boulevard, Suite 100',
    city: 'San Francisco, CA',
    activeCounters: 4,
    openHours: '08:00 - 19:00',
  },
  {
    id: 'br-west',
    name: 'Pacific Medical Annex',
    address: '880 Ocean Promenade',
    city: 'San Francisco, CA',
    activeCounters: 3,
    openHours: '08:30 - 18:00',
  },
  {
    id: 'br-terminal',
    name: 'Transit Terminal 2 Kiosk',
    address: 'Concourse B, Gate 14',
    city: 'San Francisco, CA',
    activeCounters: 2,
    openHours: '06:00 - 22:00',
  },
];

export const INITIAL_SERVICES: ServiceCategory[] = [
  {
    id: 'srv-express',
    name: 'Express Consultation',
    codePrefix: 'EX',
    avgDurationMin: 5,
    queueCount: 3,
    activeCounters: 2,
    color: '#6366F1', // Primary Indigo
    description: 'Quick renewals, identity checks, and single-document verifications.',
  },
  {
    id: 'srv-specialist',
    name: 'Specialist Intake & Review',
    codePrefix: 'SP',
    avgDurationMin: 14,
    queueCount: 2,
    activeCounters: 1,
    color: '#8B5CF6', // Secondary Violet
    description: 'Comprehensive evaluations, case filing, and in-depth advisor reviews.',
  },
  {
    id: 'srv-diagnostics',
    name: 'Diagnostics & Labs',
    codePrefix: 'DL',
    avgDurationMin: 8,
    queueCount: 2,
    activeCounters: 1,
    color: '#38BDF8', // Slate Accent
    description: 'Biometric screening, imaging handoff, and sample drop-off stations.',
  },
  {
    id: 'srv-pharmacy',
    name: 'Prescription & Dispatch',
    codePrefix: 'RX',
    avgDurationMin: 4,
    queueCount: 1,
    activeCounters: 1,
    color: '#10B981', // Emerald Spring
    description: 'Priority counter for packaging pickup, medications, and fast checkout.',
  },
];

export const INITIAL_COUNTERS: Counter[] = [
  {
    id: 'cnt-1',
    code: 'A1',
    name: 'Station A1 - Express Primary',
    serviceIds: ['srv-express', 'srv-pharmacy'],
    currentTicketId: 't-104',
    operatorName: 'Elena Vance',
    status: 'busy',
    totalServedToday: 38,
    avgServiceTimeSec: 280,
  },
  {
    id: 'cnt-2',
    code: 'A2',
    name: 'Station A2 - Express Rapid',
    serviceIds: ['srv-express'],
    currentTicketId: 't-105',
    operatorName: 'Marcus Thorne',
    status: 'busy',
    totalServedToday: 42,
    avgServiceTimeSec: 245,
  },
  {
    id: 'cnt-3',
    code: 'B1',
    name: 'Station B1 - Specialist Pod',
    serviceIds: ['srv-specialist'],
    currentTicketId: 't-042',
    operatorName: 'Dr. Sarah Lin',
    status: 'busy',
    totalServedToday: 19,
    avgServiceTimeSec: 720,
  },
  {
    id: 'cnt-4',
    code: 'C1',
    name: 'Station C1 - Diagnostic Lab',
    serviceIds: ['srv-diagnostics'],
    currentTicketId: 't-088',
    operatorName: 'Julian Hayes',
    status: 'active',
    totalServedToday: 27,
    avgServiceTimeSec: 410,
  },
];

const now = Date.now();

export const INITIAL_TICKETS: Ticket[] = [
  // Currently serving
  {
    id: 't-104',
    number: 'EX-104',
    customerName: 'Robert Vance',
    phone: '+1 (555) 234-8901',
    serviceId: 'srv-express',
    partySize: 1,
    status: 'serving',
    joinedAt: now - 18 * 60 * 1000,
    estimatedWaitSec: 0,
    counterAssigned: 'A1',
    serviceStartedAt: now - 3 * 60 * 1000,
  },
  {
    id: 't-105',
    number: 'EX-105',
    customerName: 'Mei-Ling Zhou',
    phone: '+1 (555) 789-1234',
    serviceId: 'srv-express',
    partySize: 2,
    status: 'serving',
    joinedAt: now - 16 * 60 * 1000,
    estimatedWaitSec: 0,
    counterAssigned: 'A2',
    serviceStartedAt: now - 2 * 60 * 1000,
  },
  {
    id: 't-042',
    number: 'SP-042',
    customerName: 'Arthur Pendelton',
    phone: '+1 (555) 345-6789',
    serviceId: 'srv-specialist',
    partySize: 1,
    status: 'serving',
    joinedAt: now - 28 * 60 * 1000,
    estimatedWaitSec: 0,
    counterAssigned: 'B1',
    serviceStartedAt: now - 8 * 60 * 1000,
  },
  {
    id: 't-088',
    number: 'DL-088',
    customerName: 'Nadia Rostova',
    phone: '+1 (555) 901-2345',
    serviceId: 'srv-diagnostics',
    partySize: 1,
    status: 'serving',
    joinedAt: now - 14 * 60 * 1000,
    estimatedWaitSec: 0,
    counterAssigned: 'C1',
    serviceStartedAt: now - 4 * 60 * 1000,
  },

  // Next in line: Almost Your Turn
  {
    id: 't-106',
    number: 'EX-106',
    customerName: 'Sofia Ramirez',
    phone: '+1 (555) 432-8765',
    serviceId: 'srv-express',
    partySize: 1,
    status: 'almost_turn',
    joinedAt: now - 12 * 60 * 1000,
    estimatedWaitSec: 90, // 1m 30s
    counterAssigned: 'A1',
    notes: 'Arrived on scheduled appointment; digital signature requested.',
  },
  {
    id: 't-201',
    number: 'RX-201',
    customerName: 'Clara Dubois',
    phone: '+1 (555) 678-9012',
    serviceId: 'srv-pharmacy',
    partySize: 1,
    status: 'almost_turn',
    joinedAt: now - 8 * 60 * 1000,
    estimatedWaitSec: 130, // 2m 10s
    counterAssigned: 'A1',
  },

  // Waiting in queue
  {
    id: 't-107',
    number: 'EX-107',
    customerName: 'Liam Chen',
    phone: '+1 (555) 876-5432',
    serviceId: 'srv-express',
    partySize: 2,
    status: 'waiting',
    joinedAt: now - 9 * 60 * 1000,
    estimatedWaitSec: 360, // 6m 00s
    isPriority: true, // VIP / Assistance
    notes: 'Requires wheelchair accessible counter height.',
  },
  {
    id: 't-043',
    number: 'SP-043',
    customerName: 'Amara Patel',
    phone: '+1 (555) 210-9876',
    serviceId: 'srv-specialist',
    partySize: 1,
    status: 'waiting',
    joinedAt: now - 15 * 60 * 1000,
    estimatedWaitSec: 720, // 12m
  },
  {
    id: 't-089',
    number: 'DL-089',
    customerName: 'David Kim',
    phone: '+1 (555) 543-2109',
    serviceId: 'srv-diagnostics',
    partySize: 1,
    status: 'waiting',
    joinedAt: now - 7 * 60 * 1000,
    estimatedWaitSec: 460, // 7m 40s
  },
  {
    id: 't-108',
    number: 'EX-108',
    customerName: 'Tariq Al-Mansoor',
    phone: '+1 (555) 321-7654',
    serviceId: 'srv-express',
    partySize: 1,
    status: 'waiting',
    joinedAt: now - 4 * 60 * 1000,
    estimatedWaitSec: 690, // 11m 30s
  },
  {
    id: 't-044',
    number: 'SP-044',
    customerName: 'Grace Hopper-Lee',
    phone: '+1 (555) 654-3210',
    serviceId: 'srv-specialist',
    partySize: 3,
    status: 'waiting',
    joinedAt: now - 3 * 60 * 1000,
    estimatedWaitSec: 1440, // 24m
  },
  {
    id: 't-090',
    number: 'DL-090',
    customerName: 'Lucas Morales',
    phone: '+1 (555) 987-6543',
    serviceId: 'srv-diagnostics',
    partySize: 1,
    status: 'waiting',
    joinedAt: now - 2 * 60 * 1000,
    estimatedWaitSec: 880, // 14m 40s
  },
];

export const INITIAL_LOGS: QueueLogEvent[] = [
  {
    id: 'log-1',
    timestamp: '14:32',
    ticketNumber: 'EX-104',
    action: 'called',
    details: 'Station A1 called EX-104 (Robert Vance)',
  },
  {
    id: 'log-2',
    timestamp: '14:30',
    ticketNumber: 'EX-103',
    action: 'completed',
    details: 'Station A2 completed service in 4m 12s',
  },
  {
    id: 'log-3',
    timestamp: '14:28',
    ticketNumber: 'SP-042',
    action: 'serving',
    details: 'Station B1 initiated specialist review with Arthur Pendelton',
  },
  {
    id: 'log-4',
    timestamp: '14:26',
    ticketNumber: 'EX-106',
    action: 'checked_in',
    details: 'Sofia Ramirez joined Express line via mobile QR scan',
  },
];

export const WAIT_TIME_TREND = [
  { time: '09:00', actual: 4.2, predicted: 4.5 },
  { time: '10:00', actual: 6.8, predicted: 6.5 },
  { time: '11:00', actual: 9.4, predicted: 8.8 },
  { time: '12:00', actual: 12.1, predicted: 11.5 },
  { time: '13:00', actual: 10.5, predicted: 10.8 },
  { time: '14:00', actual: 7.6, predicted: 8.0 },
  { time: '15:00', actual: 6.2, predicted: 6.0 },
];

export const HOURLY_THROUGHPUT = [
  { time: '09:00', served: 32, target: 30 },
  { time: '10:00', served: 41, target: 38 },
  { time: '11:00', served: 48, target: 40 },
  { time: '12:00', served: 52, target: 42 },
  { time: '13:00', served: 45, target: 40 },
  { time: '14:00', served: 39, target: 38 },
];
