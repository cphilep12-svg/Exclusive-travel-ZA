import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Plane, Bus, Hotel, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Ticket } from '@/types';

interface DealsCarouselProps {
  tickets: Ticket[];
  onBook: (ticket: Ticket) => void;
}

const typeConfig = {
  flight: { icon: Plane, badgeClass: 'badge-flight', label: 'Flight' },
  bus: { icon: Bus, badgeClass: 'badge-bus', label: 'Bus' },
  hotel: { icon: Hotel, badgeClass: 'badge-hotel', label: 'Hotel' },
  sport: { icon: Trophy, badgeClass: 'badge-sport', label: 'Sport' },
};

export function DealsCarousel({ tickets, onBook }: DealsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Get first 8 tickets for deals
  const deals = tickets.slice(0, 8);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Exclusive <span className="text-blue-600">Deals</span>
            </h2>
            <p className="text-slate-600">
              Handpicked offers just for you
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full w-12 h-12 border-slate-200 hover:bg-slate-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full w-12 h-12 border-slate-200 hover:bg-slate-100"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="carousel-container -mx-4 px-4"
        >
          {deals.map((deal) => {
            const config = typeConfig[deal.type];
            const Icon = config.icon;
            
            return (
              <div
                key={deal._id}
                className="carousel-item w-72"
              >
                <div className="deal-card">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={deal.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
                      alt={deal.title || `${deal.from} to ${deal.to}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className={`absolute top-3 left-3 badge ${config.badgeClass}`}>
                      <Icon className="w-3 h-3 mr-1" />
                      {config.label}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">
                      {deal.type === 'hotel' || deal.type === 'sport'
                        ? deal.title
                        : `${deal.from} → ${deal.to}`}
                    </h3>
                    
                    {deal.airline && (
                      <p className="text-sm text-slate-500 mb-2">{deal.airline}</p>
                    )}
                    {deal.hotelName && (
                      <p className="text-sm text-slate-500 mb-2">{deal.hotelName}</p>
                    )}
                    
                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <p className="text-xs text-slate-500">From</p>
                        <p className="price-tag">R{deal.price}</p>
                      </div>
                      <Button
                        onClick={() => onBook(deal)}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Book Now
                      </Button>
                    </div>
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
