import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Types
export interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  image: string;
  amenities: string[];
  maxGuests: number;
  available: boolean;
}

export interface Reservation {
  id: string;
  roomId: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out';
  totalAmount: number;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

export interface Review {
  id: string;
  guestName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Bill {
  id: string;
  reservationId: string;
  guestName: string;
  roomNumber: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'unpaid' | 'paid';
  dueDate: string;
  createdAt: string;
}

export interface BillItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface HotelState {
  rooms: Room[];
  reservations: Reservation[];
  services: Service[];
  reviews: Review[];
  bills: Bill[];
  isAdminLoggedIn: boolean;
  currentUser: string | null;
}

// Initial State
const initialState: HotelState = {
  rooms: [
    {
      id: '1',
      name: 'Deluxe King Suite',
      type: 'Suite',
      price: 299,
      description: 'A luxurious suite with a king-size bed, ocean view, and a private balcony. Perfect for a lavish getaway.',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=300&fit=crop',
      amenities: ['Ocean View', 'Private Balcony', 'Mini Bar', 'Room Service'],
      maxGuests: 2,
      available: true,
    },
    {
      id: '2',
      name: 'Executive Double Room',
      type: 'Standard',
      price: 199,
      description: 'A spacious room with two queen beds, a work desk, and city views. Ideal for business travelers or families.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&h=300&fit=crop',
      amenities: ['City View', 'Work Desk', 'Coffee Machine', 'Free WiFi'],
      maxGuests: 4,
      available: true,
    },
    {
      id: '3',
      name: 'Compact Single Room',
      type: 'Economy',
      price: 129,
      description: 'A cozy and efficient room with a single bed, perfect for solo adventurers exploring the city.',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500&h=300&fit=crop',
      amenities: ['City View', 'Free WiFi', 'Air Conditioning'],
      maxGuests: 1,
      available: true,
    },
  ],
  reservations: [
    {
      id: '1',
      roomId: '1',
      guestName: 'Laura Palmer',
      checkIn: '2025-10-01',
      checkOut: '2025-10-05',
      guests: 2,
      status: 'confirmed',
      totalAmount: 1196,
      createdAt: '2025-09-15',
    },
    {
      id: '2',
      roomId: '3',
      guestName: 'Dale Cooper',
      checkIn: '2025-10-02',
      checkOut: '2025-10-04',
      guests: 1,
      status: 'checked-in',
      totalAmount: 258,
      createdAt: '2025-09-20',
    },
    {
      id: '3',
      roomId: '2',
      guestName: 'Audrey Horne',
      checkIn: '2025-10-03',
      checkOut: '2025-10-06',
      guests: 2,
      status: 'pending',
      totalAmount: 597,
      createdAt: '2025-09-25',
    },
  ],
  services: [
    {
      id: '1',
      name: 'In-Room Dining',
      description: 'Enjoy delicious meals from our 24/7 room service menu, delivered right to your door.',
      price: 45,
      category: 'Dining',
      available: true,
    },
    {
      id: '2',
      name: 'Spa & Wellness',
      description: 'Indulge in relaxing massages and treatments at our luxurious on-site spa.',
      price: 150,
      category: 'Wellness',
      available: true,
    },
    {
      id: '3',
      name: 'Laundry & Dry Cleaning',
      description: 'Keep your wardrobe fresh with our professional and efficient laundry services.',
      price: 25,
      category: 'Housekeeping',
      available: true,
    },
    {
      id: '4',
      name: 'Concierge Desk',
      description: 'Our knowledgeable concierge is here to help you with bookings, recommendations, and more.',
      price: 0,
      category: 'Concierge',
      available: true,
    },
    {
      id: '5',
      name: 'Airport Transfer',
      description: 'Arrange for a comfortable and convenient shuttle service to and from the airport.',
      price: 75,
      category: 'Transportation',
      available: true,
    },
    {
      id: '6',
      name: 'Car Rental',
      description: 'Explore the area at your own pace with our easy and affordable car rental options.',
      price: 120,
      category: 'Transportation',
      available: true,
    },
  ],
  reviews: [
    {
      id: '1',
      guestName: 'Emily R.',
      rating: 5,
      comment: 'The attention to detail was impeccable. From the room decor to the service, everything exceeded our expectations. We will definitely be back!',
      date: '2025-09-10',
      verified: true,
    },
    {
      id: '2',
      guestName: 'David L.',
      rating: 4,
      comment: 'The hotel is perfectly located, and the staff were incredibly helpful and friendly. The breakfast buffet was also a highlight of our stay.',
      date: '2025-09-05',
      verified: true,
    },
    {
      id: '3',
      guestName: 'Sarah J.',
      rating: 5,
      comment: 'Our room was spotless and very modern. The bed was extremely comfortable. A great value for the price.',
      date: '2025-08-28',
      verified: true,
    },
  ],
  bills: [
    {
      id: '1',
      reservationId: '1',
      guestName: 'John Doe',
      roomNumber: '408',
      items: [
        { id: '1', description: 'Deluxe King Suite', quantity: 5, unitPrice: 299, total: 1495 },
        { id: '2', description: 'In-Room Dining', quantity: 3, unitPrice: 45, total: 135 },
        { id: '3', description: 'Spa Treatment', quantity: 1, unitPrice: 150, total: 150 },
      ],
      subtotal: 1780,
      tax: 178,
      total: 1958,
      status: 'unpaid',
      dueDate: '2025-09-15',
      createdAt: '2025-09-10',
    },
    {
      id: '2',
      reservationId: '2',
      guestName: 'Laura Palmer',
      roomNumber: '301',
      items: [
        { id: '1', description: 'Deluxe King Suite', quantity: 4, unitPrice: 299, total: 1196 },
        { id: '2', description: 'Laundry Service', quantity: 2, unitPrice: 25, total: 50 },
      ],
      subtotal: 1246,
      tax: 124.6,
      total: 1370.6,
      status: 'unpaid',
      dueDate: '2025-10-05',
      createdAt: '2025-09-15',
    },
  ],
  isAdminLoggedIn: false,
  currentUser: null,
};

// Action Types
type HotelAction =
  | { type: 'LOGIN_ADMIN'; payload: string }
  | { type: 'LOGOUT_ADMIN' }
  | { type: 'ADD_RESERVATION'; payload: Reservation }
  | { type: 'UPDATE_RESERVATION'; payload: { id: string; updates: Partial<Reservation> } }
  | { type: 'ADD_REVIEW'; payload: Review }
  | { type: 'ADD_BILL'; payload: Bill }
  | { type: 'UPDATE_BILL'; payload: { id: string; updates: Partial<Bill> } }
  | { type: 'ADD_SERVICE_REQUEST'; payload: { serviceId: string; roomNumber: string; requests: string } };

// Reducer
const hotelReducer = (state: HotelState, action: HotelAction): HotelState => {
  switch (action.type) {
    case 'LOGIN_ADMIN':
      return {
        ...state,
        isAdminLoggedIn: true,
        currentUser: action.payload,
      };
    case 'LOGOUT_ADMIN':
      return {
        ...state,
        isAdminLoggedIn: false,
        currentUser: null,
      };
    case 'ADD_RESERVATION':
      return {
        ...state,
        reservations: [...state.reservations, action.payload],
      };
    case 'UPDATE_RESERVATION':
      return {
        ...state,
        reservations: state.reservations.map(reservation =>
          reservation.id === action.payload.id
            ? { ...reservation, ...action.payload.updates }
            : reservation
        ),
      };
    case 'ADD_REVIEW':
      return {
        ...state,
        reviews: [...state.reviews, action.payload],
      };
    case 'ADD_BILL':
      return {
        ...state,
        bills: [...state.bills, action.payload],
      };
    case 'UPDATE_BILL':
      return {
        ...state,
        bills: state.bills.map(bill =>
          bill.id === action.payload.id
            ? { ...bill, ...action.payload.updates }
            : bill
        ),
      };
    default:
      return state;
  }
};

// Context
const HotelContext = createContext<{
  state: HotelState;
  dispatch: React.Dispatch<HotelAction>;
} | null>(null);

// Provider
export const HotelProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(hotelReducer, initialState);

  return (
    <HotelContext.Provider value={{ state, dispatch }}>
      {children}
    </HotelContext.Provider>
  );
};

// Hook
export const useHotel = () => {
  const context = useContext(HotelContext);
  if (!context) {
    throw new Error('useHotel must be used within a HotelProvider');
  }
  return context;
};
