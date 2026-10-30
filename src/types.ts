export type TicketStatus = 'waiting' | 'almost_turn' | 'serving' | 'completed' | 'cancelled' | 'delayed';

export interface Ticket {
  id: string;
  number: string;
  customerName: string;
  phone: string;
  serviceId: string;
  partySize: number;
  status: TicketStatus;
  joinedAt: number; // timestamp ms
  estimatedWaitSec: number;
  counterAssigned?: string;
  notes?: string;
  isPriority?: boolean;
  serviceStartedAt?: number;
  completedAt?: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
  codePrefix: string;
  avgDurationMin: number;
  queueCount: number;
  activeCounters: number;
  color: string;
  description: string;
}

export interface Counter {
  id: string;
  code: string;
  name: string;
  serviceIds: string[];
  currentTicketId?: string;
  operatorName: string;
  status: 'active' | 'busy' | 'break' | 'offline';
  totalServedToday: number;
  avgServiceTimeSec: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  activeCounters: number;
  openHours: string;
}

export interface QueueLogEvent {
  id: string;
  timestamp: string;
  ticketNumber: string;
  action: 'checked_in' | 'called' | 'serving' | 'completed' | 'delayed' | 'cancelled' | 'transferred';
  details: string;
}
