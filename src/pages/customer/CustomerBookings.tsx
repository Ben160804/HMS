import React from 'react';
import { useHotel } from '../../context/HotelContext';
import './CustomerBookings.css';
import { cancelBooking } from '../../services/api';
import { Calendar, Check, X, Clock, Sun } from 'lucide-react';

const CustomerBookings: React.FC = () => {
    const { state, dispatch } = useHotel();

    const handleCancelBooking = async (bookingId: string) => {
        if (window.confirm('Are you sure you want to cancel this booking?')) {
            await cancelBooking(bookingId);
            dispatch({ type: 'CANCEL_BOOKING', payload: { id: bookingId } });
        }
    };
    
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'confirmed':
                return <Check size={20} />;
            case 'pending':
                return <Clock size={20} />;
            case 'cancelled':
                return <X size={20} />;
            default:
                return <Sun size={20} />;
        }
    };

    return (
        <div className="customer-bookings-page">
            <div className="bookings-hero">
                <div className="hero-content">
                    <h1 className="hero-title">My Bookings</h1>
                    <p className="hero-subtitle">
                        View, manage, and cancel your upcoming reservations
                    </p>
                </div>
            </div>
            <div className="container">
                <div className="customer-bookings">
                    <div className="bookings-list">
                        {state.customerBookings.map(booking => (
                            <div key={booking.id} className={`booking-item status-${booking.status}`}>
                                <div className="booking-header">
                                    <div className="booking-status">
                                        {getStatusIcon(booking.status)}
                                        <span>{booking.status}</span>
                                    </div>
                                    <div className="booking-id">#{booking.id}</div>
                                </div>
                                <div className="booking-body">
                                    <h2 className="room-name">Room {booking.roomId}</h2>
                                    <div className="booking-dates">
                                        <div className="date-item">
                                            <Calendar size={16} />
                                            <span>Check-in:</span>
                                            <span>{booking.checkIn}</span>
                                        </div>
                                        <div className="date-item">
                                            <Calendar size={16} />
                                            <span>Check-out:</span>
                                            <span>{booking.checkOut}</span>
                                        </div>
                                    </div>
                                    <div className="booking-total">
                                        <span>Total:</span>
                                        <span className="total-amount">₹{booking.total.toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="booking-footer">
                                    {booking.status !== 'cancelled' && (
                                        <button className="btn btn-cancel" onClick={() => handleCancelBooking(booking.id)}>
                                            Cancel Booking
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerBookings;
