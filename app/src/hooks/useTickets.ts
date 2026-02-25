import { useState, useCallback } from 'react';
import type { Ticket, SearchParams } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = useCallback(async (params?: SearchParams) => {
    setLoading(true);
    setError(null);
    
    try {
      const queryParams = new URLSearchParams();
      if (params?.type && params.type !== 'accommodation') {
        queryParams.append('type', params.type);
      } else if (params?.type === 'accommodation') {
        queryParams.append('type', 'hotel');
      }
      if (params?.from) queryParams.append('from', params.from);
      if (params?.to) queryParams.append('to', params.to);
      if (params?.date) queryParams.append('date', params.date);

      const response = await fetch(`${API_URL}/tickets?${queryParams}`);
      const data = await response.json();

      if (response.ok) {
        setTickets(data.tickets);
      } else {
        setError(data.message || 'Failed to fetch tickets');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const getTicket = useCallback(async (id: string): Promise<Ticket | null> => {
    try {
      const response = await fetch(`${API_URL}/tickets/${id}`);
      const data = await response.json();

      if (response.ok) {
        return data.ticket;
      }
      return null;
    } catch (err) {
      return null;
    }
  }, []);

  const createTicket = useCallback(async (ticketData: Partial<Ticket>, token: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(ticketData)
      });

      const data = await response.json();

      if (response.ok) {
        setTickets(prev => [data.ticket, ...prev]);
        return { success: true };
      }
      return { success: false, message: data.message || 'Failed to create ticket' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  const updateTicket = useCallback(async (id: string, ticketData: Partial<Ticket>, token: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/tickets/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(ticketData)
      });

      const data = await response.json();

      if (response.ok) {
        setTickets(prev => prev.map(t => t._id === id ? data.ticket : t));
        return { success: true };
      }
      return { success: false, message: data.message || 'Failed to update ticket' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  const deleteTicket = useCallback(async (id: string, token: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/tickets/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setTickets(prev => prev.filter(t => t._id !== id));
        return { success: true };
      }
      return { success: false, message: data.message || 'Failed to delete ticket' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  return {
    tickets,
    loading,
    error,
    fetchTickets,
    getTicket,
    createTicket,
    updateTicket,
    deleteTicket
  };
}
