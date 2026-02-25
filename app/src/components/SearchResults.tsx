import { Plane, Bus, Hotel, Trophy, Calendar, Users, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Ticket } from '@/types';

interface SearchResultsProps {
  tickets: Ticket[];
  loading: boolean;
  onBook: (ticket: Ticket) => void;
  searchParams: { type: string; from?: string; to?: string; date?: string } | null;
}

const typeConfig = {
  flight: { icon: Plane, badgeClass: 'badge-flight', label: 'Flight', bgClass: 'bg-blue-50' },
  bus: { icon: Bus, badgeClass: 'badge-bus', label: 'Bus', bgClass: 'bg-green-50' },
  hotel: { icon: Hotel, badgeClass: 'badge-hotel', label: 'Hotel', bgClass: 'bg-purple-50' },
  sport: { icon: Trophy, badgeClass: 'badge-sport', label: 'Sport', bgClass: 'bg-orange-50' },
};

export function SearchResults({ tickets, loading, onBook, searchParams }: SearchResultsProps) {
  if (loading) {
    return (
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-slate-600">Searching for the best deals...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!searchParams) {
    return null;
  }

  if (tickets.length === 0) {
    return (
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plane className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No results found</h3>
            <p className="text-slate-600">
              Try adjusting your search criteria or dates
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="search-results" className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Search Results
            </h2>
            <p className="text-slate-600">
              Found {tickets.length} {tickets.length === 1 ? 'result' : 'results'}
              {searchParams.from && ` from ${searchParams.from}`}
              {searchParams.to && ` to ${searchParams.to}`}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {tickets.map((ticket) => {
            const config = typeConfig[ticket.type];
            const Icon = config.icon;
            
            return (
              <div
                key={ticket._id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Image */}
                  <div className="w-full lg:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={ticket.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
                      alt={ticket.title || `${ticket.from} to ${ticket.to}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className={`inline-flex items-center gap-1.5 badge ${config.badgeClass} mb-3`}>
                          <Icon className="w-3 h-3" />
                          {config.label}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">
                          {ticket.type === 'hotel' || ticket.type === 'sport'
                            ? ticket.title
                            : `${ticket.from} → ${ticket.to}`}
                        </h3>
                        {ticket.airline && (
                          <p className="text-sm text-slate-500 mt-1">{ticket.airline}</p>
                        )}
                        {ticket.hotelName && (
                          <p className="text-sm text-slate-500 mt-1">{ticket.hotelName}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-blue-600">R{ticket.price}</p>
                        <p className="text-sm text-slate-500">per person</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(ticket.date).toLocaleDateString('en-ZA', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short'
                        })}
                      </div>
                      {ticket.duration && (
                        <div className="flex items-center gap-1.5">
                          <ArrowRight className="w-4 h-4" />
                          {ticket.duration}
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        {ticket.seatsAvailable} seats left
                      </div>
                    </div>

                    {ticket.description && (
                      <p className="text-sm text-slate-600 mb-4">{ticket.description}</p>
                    )}
                  </div>

                  {/* Book Button */}
                  <div className="flex items-center lg:justify-end">
                    <Button
                      onClick={() => onBook(ticket)}
                      className="w-full lg:w-auto bg-blue-600 hover:bg-blue-700 px-8"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
