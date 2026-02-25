import { useState, useCallback } from 'react';
import type { Booking } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUserBookings = useCallback(async (token: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/bookings/user`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(data.bookings);
      } else {
        setError(data.message || 'Failed to fetch bookings');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAllBookings = useCallback(async (token: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/bookings/all`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(data.bookings);
      } else {
        setError(data.message || 'Failed to fetch bookings');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createBooking = useCallback(async (ticketId: string, quantity: number, token: string): Promise<{ success: boolean; booking?: Booking; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ticketId, quantity })
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(prev => [data.booking, ...prev]);
        return { success: true, booking: data.booking };
      }
      return { success: false, message: data.message || 'Failed to create booking' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  const cancelBooking = useCallback(async (bookingId: string, token: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(prev => prev.map(b => b._id === bookingId ? { ...b, status: 'cancelled' as const } : b));
        return { success: true };
      }
      return { success: false, message: data.message || 'Failed to cancel booking' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  const updateBookingStatus = useCallback(async (bookingId: string, status: string, token: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(prev => prev.map(b => b._id === bookingId ? data.booking : b));
        return { success: true };
      }
      return { success: false, message: data.message || 'Failed to update booking' };
    } catch (err) {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  return {
    bookings,
    loading,
    error,
    fetchUserBookings,
    fetchAllBookings,
    createBooking,
    cancelBooking,
    updateBookingStatus
  };
}
