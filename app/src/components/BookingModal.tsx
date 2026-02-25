import { useState } from 'react';
import { X, CheckCircle, Loader2, Plane, Bus, Hotel, Trophy, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Ticket, Booking } from '@/types';

interface BookingModalProps {
  ticket: Ticket | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (ticketId: string, quantity: number) => Promise<{ success: boolean; booking?: Booking; message?: string }>;
  isAuthenticated: boolean;
  onLoginClick: () => void;
}

const typeConfig = {
  flight: { icon: Plane, label: 'Flight', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  bus: { icon: Bus, label: 'Bus', color: 'text-green-600', bgColor: 'bg-green-50' },
  hotel: { icon: Hotel, label: 'Hotel', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  sport: { icon: Trophy, label: 'Sport', color: 'text-orange-600', bgColor: 'bg-orange-50' },
};

export function BookingModal({ ticket, isOpen, onClose, onConfirm, isAuthenticated, onLoginClick }: BookingModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  if (!isOpen || !ticket) return null;

  const config = typeConfig[ticket.type];
  const Icon = config.icon;
  const totalPrice = ticket.price * quantity;

  const handleConfirm = async () => {
    if (!isAuthenticated) {
      onLoginClick();
      onClose();
      return;
    }

    setLoading(true);
    setError('');

    const result = await onConfirm(ticket._id, quantity);

    if (result.success && result.booking) {
      setBooking(result.booking);
      setSuccess(true);
    } else {
      setError(result.message || 'Booking failed. Please try again.');
    }

    setLoading(false);
  };

  const handleClose = () => {
    setQuantity(1);
    setError('');
    setSuccess(false);
    setBooking(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {success ? 'Booking Confirmed!' : 'Confirm Booking'}
            </h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Booking Successful!
              </h3>
              <p className="text-slate-600 mb-6">
                Your booking has been confirmed. Check your email for details.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm text-slate-500 mb-1">Booking Reference</p>
                <p className="text-lg font-mono font-bold text-slate-900">
                  {booking?._id?.slice(-8).toUpperCase()}
                </p>
              </div>
              <Button onClick={handleClose} className="bg-blue-600 hover:bg-blue-700">
                Done
              </Button>
            </div>
          ) : (
            <>
              {/* Ticket Info */}
              <div className={`${config.bgColor} rounded-2xl p-4 mb-6`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${config.color.replace('text', 'bg')} bg-opacity-20 rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${config.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">
                      {ticket.type === 'hotel' || ticket.type === 'sport'
                        ? ticket.title
                        : `${ticket.from} → ${ticket.to}`}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(ticket.date).toLocaleDateString('en-ZA')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {ticket.seatsAvailable} available
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Number of Tickets
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(ticket.seatsAvailable, quantity + 1))}
                    className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="border-t border-slate-100 pt-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-600">Price per ticket</span>
                  <span className="font-medium">R{ticket.price}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-600">Quantity</span>
                  <span className="font-medium">× {quantity}</span>
                </div>
                <div className="flex items-center justify-between text-lg font-bold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-blue-600">R{totalPrice}</span>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg mb-4">
                  {error}
                </div>
              )}

              {!isAuthenticated && (
                <div className="p-4 bg-amber-50 rounded-xl mb-4">
                  <p className="text-sm text-amber-800">
                    Please login to complete your booking.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirm}
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : isAuthenticated ? (
                    'Confirm Booking'
                  ) : (
                    'Login to Book'
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
