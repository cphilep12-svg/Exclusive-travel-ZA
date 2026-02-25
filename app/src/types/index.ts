export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface Ticket {
  _id: string;
  type: 'flight' | 'bus' | 'hotel' | 'sport';
  from: string;
  to?: string;
  title?: string;
  description?: string;
  price: number;
  date: string;
  returnDate?: string;
  seatsAvailable: number;
  image: string;
  duration?: string;
  airline?: string;
  hotelName?: string;
  rating?: number;
  createdAt?: string;
}

export interface Booking {
  _id: string;
  userId: string | User;
  ticketId: string | Ticket;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  quantity: number;
  totalPrice: number;
  passengerDetails?: Array<{
    name: string;
    age?: number;
    seatNumber?: string;
  }>;
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'failed';
  createdAt: string;
  updatedAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface SearchParams {
  type: string;
  from?: string;
  to?: string;
  date?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{ msg: string }>;
}

export type TabType = 'flight' | 'bus' | 'accommodation' | 'sport';
