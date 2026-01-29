import { create } from 'zustand';
import type { Ticket, TicketStatus, TicketPriority } from '../types';

interface TicketFilters {
  search?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  assignedToId?: string;
  projectId?: string;
}

interface TicketUpdate {
  id: string;
  data: Partial<Ticket>;
}

interface TicketStore {
  // State
  tickets: Ticket[];
  currentTicket: Ticket | null;
  selectedTicketId: string | null;
  loading: boolean;
  filters: TicketFilters;

  // Actions
  setTickets: (tickets: Ticket[]) => void;
  setCurrentTicket: (ticket: Ticket | null) => void;
  setSelectedTicketId: (id: string | null) => void;
  addTicket: (ticket: Ticket) => void;
  updateTicket: (id: string, data: Partial<Ticket>) => void;
  deleteTicket: (id: string) => void;
  setFilters: (filters: TicketFilters) => void;
  bulkUpdateTickets: (updates: TicketUpdate[]) => void;
  setLoading: (loading: boolean) => void;
  clearTickets: () => void;
}

export const useTicketStore = create<TicketStore>((set) => ({
  tickets: [],
  currentTicket: null,
  selectedTicketId: null,
  loading: false,
  filters: {},

  setTickets: (tickets) => set({ tickets }),

  setCurrentTicket: (ticket) => set({ currentTicket: ticket }),

  setSelectedTicketId: (id) => set({ selectedTicketId: id }),

  addTicket: (ticket) =>
    set((state) => ({
      tickets: [ticket, ...state.tickets],
    })),

  updateTicket: (id, data) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === id ? { ...t, ...data } : t
      ),
      currentTicket:
        state.currentTicket?.id === id
          ? { ...state.currentTicket, ...data }
          : state.currentTicket,
    })),

  deleteTicket: (id) =>
    set((state) => ({
      tickets: state.tickets.filter((t) => t.id !== id),
      currentTicket: state.currentTicket?.id === id ? null : state.currentTicket,
      selectedTicketId: state.selectedTicketId === id ? null : state.selectedTicketId,
    })),

  setFilters: (filters) => set({ filters }),

  bulkUpdateTickets: (updates) =>
    set((state) => {
      const updateMap = new Map(updates.map((u) => [u.id, u.data]));
      return {
        tickets: state.tickets.map((t) => {
          const update = updateMap.get(t.id);
          return update ? { ...t, ...update } : t;
        }),
      };
    }),

  setLoading: (loading) => set({ loading }),

  clearTickets: () =>
    set({
      tickets: [],
      currentTicket: null,
      selectedTicketId: null,
    }),
}));
