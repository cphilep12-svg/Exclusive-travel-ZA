import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  Calendar, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  X,
  Plane,
  Bus,
  Hotel,
  Trophy,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Ticket as TicketType, Booking, User as UserType } from '@/types';

interface AdminDashboardProps {
  user: UserType | null;
  onLogout: () => void;
  tickets: TicketType[];
  bookings: Booking[];
  onCreateTicket: (ticketData: Partial<TicketType>, token: string) => Promise<{ success: boolean; message?: string }>;
  onUpdateTicket: (id: string, ticketData: Partial<TicketType>, token: string) => Promise<{ success: boolean; message?: string }>;
  onDeleteTicket: (id: string, token: string) => Promise<{ success: boolean; message?: string }>;
  fetchTickets: () => void;
  fetchBookings: (token: string) => void;
}

type TabType = 'dashboard' | 'tickets' | 'bookings';

const typeIcons = {
  flight: Plane,
  bus: Bus,
  hotel: Hotel,
  sport: Trophy,
};

export function AdminDashboard({ 
  user, 
  onLogout, 
  tickets, 
  bookings, 
  onCreateTicket,
  onUpdateTicket,
  onDeleteTicket,
  fetchTickets,
  fetchBookings
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<TicketType | null>(null);
  const [formData, setFormData] = useState<{
    type: 'flight' | 'bus' | 'hotel' | 'sport';
    from: string;
    to: string;
    title: string;
    description: string;
    price: string;
    date: string;
    seatsAvailable: string;
    image: string;
    duration: string;
    airline: string;
    hotelName: string;
  }>({
    type: 'flight',
    from: '',
    to: '',
    title: '',
    description: '',
    price: '',
    date: '',
    seatsAvailable: '',
    image: '',
    duration: '',
    airline: '',
    hotelName: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token') || '';

  useEffect(() => {
    fetchTickets();
    fetchBookings(token);
  }, []);

  const handleCreate = () => {
    setEditingTicket(null);
    setFormData({
      type: 'flight',
      from: '',
      to: '',
      title: '',
      description: '',
      price: '',
      date: '',
      seatsAvailable: '',
      image: '',
      duration: '',
      airline: '',
      hotelName: '',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (ticket: TicketType) => {
    setEditingTicket(ticket);
    setFormData({
      type: ticket.type,
      from: ticket.from || '',
      to: ticket.to || '',
      title: ticket.title || '',
      description: ticket.description || '',
      price: ticket.price.toString(),
      date: ticket.date ? new Date(ticket.date).toISOString().split('T')[0] : '',
      seatsAvailable: ticket.seatsAvailable.toString(),
      image: ticket.image || '',
      duration: ticket.duration || '',
      airline: ticket.airline || '',
      hotelName: ticket.hotelName || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this ticket?')) {
      const result = await onDeleteTicket(id, token);
      if (result.success) {
        fetchTickets();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const ticketData: Partial<TicketType> = {
      type: formData.type,
      from: formData.from,
      to: formData.to,
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      date: formData.date,
      seatsAvailable: Number(formData.seatsAvailable),
      image: formData.image,
      duration: formData.duration,
      airline: formData.airline,
      hotelName: formData.hotelName,
    };

    const result = editingTicket
      ? await onUpdateTicket(editingTicket._id, ticketData, token)
      : await onCreateTicket(ticketData, token);

    if (result.success) {
      setIsModalOpen(false);
      fetchTickets();
    } else {
      setError(result.message || 'Operation failed');
    }

    setLoading(false);
  };

  const stats = {
    totalTickets: tickets.length,
    totalBookings: bookings.length,
    totalRevenue: bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0),
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Ticket className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Tickets</p>
              <p className="text-2xl font-bold">{stats.totalTickets}</p>
            </div>
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Bookings</p>
              <p className="text-2xl font-bold">{stats.totalBookings}</p>
            </div>
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Revenue</p>
              <p className="text-2xl font-bold">R{stats.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="stats-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Pending Bookings</p>
              <p className="text-2xl font-bold">{stats.pendingBookings}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold">Recent Bookings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table-custom">
            <thead>
              <tr>
                <th>User</th>
                <th>Ticket</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 5).map((booking) => (
                <tr key={booking._id}>
                  <td>
                    {typeof booking.userId === 'object' 
                      ? (booking.userId as UserType).name 
                      : booking.userId}
                  </td>
                  <td>
                    {typeof booking.ticketId === 'object'
                      ? (booking.ticketId as TicketType).title || 
                        `${(booking.ticketId as TicketType).from} → ${(booking.ticketId as TicketType).to}`
                      : booking.ticketId}
                  </td>
                  <td>R{booking.totalPrice}</td>
                  <td>
                    <span className={`status-${booking.status}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTickets = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-lg font-bold">Manage Tickets</h3>
        <Button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Ticket
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="table-custom">
          <thead>
            <tr>
              <th>Type</th>
              <th>Route/Event</th>
              <th>Price</th>
              <th>Date</th>
              <th>Seats</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => {
              const Icon = typeIcons[ticket.type];
              return (
                <tr key={ticket._id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="capitalize">{ticket.type}</span>
                    </div>
                  </td>
                  <td>
                    {ticket.title || `${ticket.from} → ${ticket.to}`}
                  </td>
                  <td>R{ticket.price}</td>
                  <td>{new Date(ticket.date).toLocaleDateString()}</td>
                  <td>{ticket.seatsAvailable}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(ticket)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(ticket._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-bold">All Bookings</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="table-custom">
          <thead>
            <tr>
              <th>User</th>
              <th>Ticket</th>
              <th>Quantity</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>
                  {typeof booking.userId === 'object' 
                    ? (booking.userId as UserType).name 
                    : booking.userId}
                </td>
                <td>
                  {typeof booking.ticketId === 'object'
                    ? (booking.ticketId as TicketType).title || 
                      `${(booking.ticketId as TicketType).from} → ${(booking.ticketId as TicketType).to}`
                    : booking.ticketId}
                </td>
                <td>{booking.quantity}</td>
                <td>R{booking.totalPrice}</td>
                <td>
                  <span className={`status-${booking.status}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  <span className={`status-${booking.paymentStatus}`}>
                    {booking.paymentStatus}
                  </span>
                </td>
                <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-slate-900 text-white z-40">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'dashboard' ? 'bg-blue-600' : 'hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('tickets')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'tickets' ? 'bg-blue-600' : 'hover:bg-slate-800'
              }`}
            >
              <Ticket className="w-5 h-5" />
              Tickets
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'bookings' ? 'bg-blue-600' : 'hover:bg-slate-800'
              }`}
            >
              <Calendar className="w-5 h-5" />
              Bookings
            </button>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-slate-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab}</h1>
            <p className="text-slate-600 mt-1">
              Manage your {activeTab} and view analytics
            </p>
          </div>

          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'tickets' && renderTickets()}
          {activeTab === 'bookings' && renderBookings()}
        </div>
      </main>

      {/* Ticket Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingTicket ? 'Edit Ticket' : 'Create Ticket'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'flight' | 'bus' | 'hotel' | 'sport' })}
                    className="input-field"
                  >
                    <option value="flight">Flight</option>
                    <option value="bus">Bus</option>
                    <option value="hotel">Hotel</option>
                    <option value="sport">Sport</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Price (R)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="input-field"
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              {(formData.type === 'flight' || formData.type === 'bus') && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">From</label>
                    <input
                      type="text"
                      value={formData.from}
                      onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                      className="input-field"
                      placeholder="Departure city"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">To</label>
                    <input
                      type="text"
                      value={formData.to}
                      onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                      className="input-field"
                      placeholder="Destination city"
                      required
                    />
                  </div>
                </div>
              )}
              {(formData.type === 'hotel' || formData.type === 'sport') && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="input-field"
                    placeholder="Event or hotel title"
                    required
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Seats Available</label>
                  <input
                    type="number"
                    value={formData.seatsAvailable}
                    onChange={(e) => setFormData({ ...formData, seatsAvailable: e.target.value })}
                    className="input-field"
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="input-field"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              {formData.type === 'flight' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Airline</label>
                    <input
                      type="text"
                      value={formData.airline}
                      onChange={(e) => setFormData({ ...formData, airline: e.target.value })}
                      className="input-field"
                      placeholder="Airline name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Duration</label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="input-field"
                      placeholder="e.g. 2h 30m"
                    />
                  </div>
                </div>
              )}
              {formData.type === 'hotel' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Hotel Name</label>
                  <input
                    type="text"
                    value={formData.hotelName}
                    onChange={(e) => setFormData({ ...formData, hotelName: e.target.value })}
                    className="input-field"
                    placeholder="Hotel name"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field min-h-[100px]"
                  placeholder="Ticket description"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    editingTicket ? 'Update Ticket' : 'Create Ticket'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
