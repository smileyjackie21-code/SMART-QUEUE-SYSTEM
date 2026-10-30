import React, { useState } from 'react';
import { X, Sparkles, User, Phone, Users, ShieldAlert } from 'lucide-react';
import { ServiceCategory } from '../types.ts';
import { playSoftPing } from '../utils/audio.ts';

interface NewTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceCategory[];
  onCreateTicket: (ticketData: {
    customerName: string;
    phone: string;
    serviceId: string;
    partySize: number;
    isPriority: boolean;
    notes?: string;
  }) => void;
}

export const NewTicketModal: React.FC<NewTicketModalProps> = ({
  isOpen,
  onClose,
  services,
  onCreateTicket,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id || 'srv-express');
  const [partySize, setPartySize] = useState(1);
  const [isPriority, setIsPriority] = useState(false);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    playSoftPing();
    onCreateTicket({
      customerName: customerName.trim(),
      phone: phone.trim() || '+1 (555) 000-0000',
      serviceId: selectedServiceId,
      partySize,
      isPriority,
      notes: notes.trim() || undefined,
    });

    // Reset and close
    setCustomerName('');
    setPhone('');
    setPartySize(1);
    setIsPriority(false);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-lg glass-elevation-3 rounded-2xl border border-slate-700/80 p-6 md:p-8 shadow-2xl overflow-hidden">
        {/* Background ambient radial */}
        <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 bg-[#6366F1]/15 rounded-full blur-3xl" />

        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-display font-bold text-white">Join Virtual Queue</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Generate an instant virtual pass with live turn tracking.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Maya Lin"
                className="w-full pl-9.5 pr-3 py-2 text-sm bg-slate-900/70 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
          </div>

          {/* Mobile Phone (for SMS notifications) */}
          <div>
            <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Mobile Phone (for Turn Alerts)
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full pl-9.5 pr-3 py-2 text-sm bg-slate-900/70 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 transition-all"
              />
            </div>
          </div>

          {/* Service Selection */}
          <div>
            <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Select Service Station
            </label>
            <div className="grid grid-cols-2 gap-2">
              {services.map((srv) => {
                const isSelected = selectedServiceId === srv.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-3 text-left rounded-xl border transition-all text-xs flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#6366F1] bg-[#6366F1]/15 text-white shadow-[0_0_12px_rgba(99,102,241,0.2)]'
                        : 'border-slate-800 bg-slate-900/50 text-[#94A3B8] hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="font-semibold text-sm text-white block mb-0.5">
                      {srv.name}
                    </span>
                    <span className="text-[11px] opacity-75 font-mono">
                      ~{srv.avgDurationMin}m avg wait · {srv.queueCount} in line
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Party Size & Priority Row */}
          <div className="grid grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
                Party Size
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPartySize(Math.max(1, partySize - 1))}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center border border-slate-700"
                >
                  -
                </button>
                <div className="flex-1 text-center font-display font-bold text-white text-base py-1 px-2 rounded-lg bg-slate-900/80 border border-slate-800">
                  {partySize}
                </div>
                <button
                  type="button"
                  onClick={() => setPartySize(partySize + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center border border-slate-700"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
                Priority Status
              </label>
              <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 cursor-pointer hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={isPriority}
                  onChange={(e) => setIsPriority(e.target.checked)}
                  className="w-4 h-4 rounded text-[#6366F1] focus:ring-[#6366F1] bg-slate-800 border-slate-700"
                />
                <span className="text-xs text-[#dae2fd]">Accessible / VIP</span>
              </label>
            </div>
          </div>

          {/* Special Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-1.5">
              Notes or Special Instructions (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Wheelchair assistance, language request..."
              className="w-full px-3 py-2 text-xs bg-slate-900/70 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#6366F1]"
            />
          </div>

          {/* Action Footer */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-white rounded-lg hover:bg-slate-800/80 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary-glow flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white rounded-lg cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Issue Live Virtual Pass</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
