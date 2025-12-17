import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import {
    getRooms,
    getReservations,
    getBills,
    getReviews,
    getServices,
    getHousekeepingTasks,
    getFoodOrders,
    getMaintenanceRequests,
    getCustomerBookings,
} from '../services/api';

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
}

export interface Reservation {
  id: string;
  roomId: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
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

export interface HousekeepingTask {
    id: string;
    roomId: string;
    status: string;
    assignedTo: string;
}

export interface FoodOrder {
    id: string;
    roomId: string;
    items: string[];
    status: string;
    createdAt: string;
}

export interface MaintenanceRequest {
    id: string;
    roomId: string;
    description: string;
    status: string;
    reportedAt: string;
}

export interface CustomerBooking {
    id: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    status: string;
    total: number;
}

export interface ServiceRequest {
    id: string;
    serviceType: string;
    roomNumber: string;
    requests: string;
}


export interface HotelState {
  rooms: Room[];
  reservations: Reservation[];
  services: Service[];
  reviews: Review[];
  bills: Bill[];
  housekeepingTasks: HousekeepingTask[];
  foodOrders: FoodOrder[];
  maintenanceRequests: MaintenanceRequest[];
  customerBookings: CustomerBooking[];
  serviceRequests: ServiceRequest[];
  isAdminLoggedIn: boolean;
  isCustomerLoggedIn: boolean;
  currentUser: string | null;
  loading: boolean;
}

// Initial State
const initialState: HotelState = {
  rooms: [],
  reservations: [],
  services: [],
  reviews: [],
  bills: [],
  housekeepingTasks: [],
  foodOrders: [],
  maintenanceRequests: [],
  customerBookings: [],
  serviceRequests: [],
  isAdminLoggedIn: false,
  isCustomerLoggedIn: false,
  currentUser: null,
  loading: true,
};

// Action Types
type HotelAction =
  | { type: 'SET_DATA'; payload: Partial<HotelState> }
  | { type: 'LOGIN_ADMIN'; payload: string }
  | { type: 'LOGOUT_ADMIN' }
  | { type: 'LOGIN_CUSTOMER'; payload: string }
  | { type: 'LOGOUT_CUSTOMER' }
  | { type: 'ADD_RESERVATION'; payload: Reservation }
  | { type: 'UPDATE_RESERVATION'; payload: { id: string; updates: Partial<Reservation> } }
  | { type: 'ADD_REVIEW'; payload: Review }
  | { type: 'ADD_BILL'; payload: Bill }
  | { type: 'UPDATE_BILL'; payload: { id: string; updates: Partial<Bill> } }
  | { type: 'UPDATE_HOUSEKEEPING_STATUS'; payload: { id: string; status: string } }
  | { type: 'UPDATE_FOOD_ORDER_STATUS'; payload: { id: string; status: string } }
  | { type: 'UPDATE_MAINTENANCE_REQUEST_STATUS'; payload: { id: string; status: string } }
  | { type: 'CANCEL_BOOKING'; payload: { id: string } }
  | { type: 'ADD_SERVICE'; payload: Service }
  | { type: 'ADD_SERVICE_REQUEST'; payload: ServiceRequest };

// Reducer
const hotelReducer = (state: HotelState, action: HotelAction): HotelState => {
  switch (action.type) {
    case 'SET_DATA':
        return { ...state, ...action.payload, loading: false };
    case 'LOGIN_ADMIN':
      return { ...state, isAdminLoggedIn: true, currentUser: action.payload };
    case 'LOGOUT_ADMIN':
      return { ...state, isAdminLoggedIn: false, currentUser: null };
    case 'LOGIN_CUSTOMER':
      return { ...state, isCustomerLoggedIn: true, currentUser: action.payload };
    case 'LOGOUT_CUSTOMER':
      return { ...state, isCustomerLoggedIn: false, currentUser: null };
    case 'ADD_RESERVATION':
      return { ...state, reservations: [...state.reservations, action.payload] };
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
      return { ...state, reviews: [...state.reviews, action.payload] };
    case 'ADD_BILL':
      return { ...state, bills: [...state.bills, action.payload] };
    case 'UPDATE_BILL':
      return {
        ...state,
        bills: state.bills.map(bill =>
          bill.id === action.payload.id
            ? { ...bill, ...action.payload.updates }
            : bill
        ),
      };
    case 'UPDATE_HOUSEKEEPING_STATUS':
        return {
            ...state,
            housekeepingTasks: state.housekeepingTasks.map(task =>
                task.id === action.payload.id ? { ...task, status: action.payload.status } : task
            ),
        };
    case 'UPDATE_FOOD_ORDER_STATUS':
        return {
            ...state,
            foodOrders: state.foodOrders.map(order =>
                order.id === action.payload.id ? { ...order, status: action.payload.status } : order
            ),
        };
    case 'UPDATE_MAINTENANCE_REQUEST_STATUS':
        return {
            ...state,
            maintenanceRequests: state.maintenanceRequests.map(request =>
                request.id === action.payload.id ? { ...request, status: action.payload.status } : request
            ),
        };
    case 'CANCEL_BOOKING':
        return {
            ...state,
            customerBookings: state.customerBookings.map(booking =>
                booking.id === action.payload.id ? { ...booking, status: 'cancelled' } : booking
            ),
        };
    case 'ADD_SERVICE':
        return {
            ...state,
            services: [...state.services, action.payload],
        };
    case 'ADD_SERVICE_REQUEST':
        return {
            ...state,
            serviceRequests: [...state.serviceRequests, action.payload],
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

  useEffect(() => {
    const fetchData = async () => {
        const [
            rooms,
            reservations,
            bills,
            reviews,
            services,
            housekeepingTasks,
            foodOrders,
            maintenanceRequests,
            customerBookings,
        ] = await Promise.all([
            getRooms(),
            getReservations(),
            getBills(),
            getReviews(),
            getServices(),
            getHousekeepingTasks(),
            getFoodOrders(),
            getMaintenanceRequests(),
            getCustomerBookings(),
        ]);
        dispatch({ type: 'SET_DATA', payload: {
            rooms: rooms as Room[],
            reservations: reservations as Reservation[],
            bills: bills as Bill[],
            reviews: reviews as Review[],
            services: services as Service[],
            housekeepingTasks: housekeepingTasks as HousekeepingTask[],
            foodOrders: foodOrders as FoodOrder[],
            maintenanceRequests: maintenanceRequests as MaintenanceRequest[],
            customerBookings: customerBookings as CustomerBooking[],
        } });
    };
    fetchData();
  }, []);

  return (
    <HotelContext.Provider value={{ state, dispatch }}>
      {state.loading ? <div>Loading...</div> : children}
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
