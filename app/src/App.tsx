import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DealsCarousel } from './components/DealsCarousel';
import { SearchResults } from './components/SearchResults';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Toast } from './components/Toast';
import { useAuth } from './hooks/useAuth';
import { useTickets } from './hooks/useTickets';
import { useBookings } from './hooks/useBookings';
import type { Ticket, TabType } from './types';
import './App.css';

function App() {
  const { user, isAuthenticated, isLoading, login, register, logout } = useAuth();
  const { tickets, loading: ticketsLoading, fetchTickets, createTicket, updateTicket, deleteTicket } = useTickets();
  const { bookings, fetchAllBookings, createBooking } = useBookings();
  
  const [searchParams, setSearchParams] = useState<{ type: TabType; from?: string; to?: string; date?: string } | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);

  // Fetch tickets on mount
  useEffect(() => {
    fetchTickets();
  }, []);

  // Check if user is admin
  useEffect(() => {
    if (user?.role === 'admin') {
      setIsAdminView(true);
    }
  }, [user]);

  const handleSearch = useCallback((params: { type: TabType; from: string; to: string; date: string }) => {
    setSearchParams(params);
    fetchTickets({
      type: params.type,
      from: params.from,
      to: params.to,
      date: params.date
    });
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [fetchTickets]);

  const handleBookClick = useCallback((ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsBookingModalOpen(true);
  }, []);

  const handleBookingConfirm = useCallback(async (ticketId: string, quantity: number) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return { success: false, message: 'Please login to book' };
    }
    
    const result = await createBooking(ticketId, quantity, token);
    
    if (result.success) {
      setToast({ message: 'Booking confirmed successfully!', type: 'success' });
      setIsBookingModalOpen(false);
      // Refresh tickets to update seat count
      fetchTickets();
    } else {
      setToast({ message: result.message || 'Booking failed', type: 'error' });
    }
    
    return result;
  }, [createBooking, fetchTickets]);

  const handleLogin = useCallback(async (email: string, password: string) => {
    const result = await login(email, password);
    if (result.success) {
      setToast({ message: 'Welcome back!', type: 'success' });
    } else {
      setToast({ message: result.message || 'Login failed', type: 'error' });
    }
    return result;
  }, [login]);

  const handleRegister = useCallback(async (name: string, email: string, password: string) => {
    const result = await register(name, email, password);
    if (result.success) {
      setToast({ message: 'Account created successfully!', type: 'success' });
    } else {
      setToast({ message: result.message || 'Registration failed', type: 'error' });
    }
    return result;
  }, [register]);

  const handleLogout = useCallback(() => {
    logout();
    setIsAdminView(false);
    setToast({ message: 'Logged out successfully', type: 'success' });
  }, [logout]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show admin dashboard for admin users
  if (isAdminView && user?.role === 'admin') {
    return (
      <>
        <AdminDashboard
          user={user}
          onLogout={handleLogout}
          tickets={tickets}
          bookings={bookings}
          onCreateTicket={createTicket}
          onUpdateTicket={updateTicket}
          onDeleteTicket={deleteTicket}
          fetchTickets={fetchTickets}
          fetchBookings={fetchAllBookings}
        />
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header
        user={user}
        isAuthenticated={isAuthenticated}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
      />

      <main>
        <Hero onSearch={handleSearch} />
        <WhyChooseUs />
        <DealsCarousel tickets={tickets} onBook={handleBookClick} />
        <SearchResults
          tickets={tickets}
          loading={ticketsLoading}
          onBook={handleBookClick}
          searchParams={searchParams}
        />
      </main>

      <Footer />

      <BookingModal
        ticket={selectedTicket}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onConfirm={handleBookingConfirm}
        isAuthenticated={isAuthenticated}
        onLoginClick={() => {}}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
