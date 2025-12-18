import React, { useState } from 'react';
import { useHotel } from '../context/HotelContext';
import { X, Calendar, Users } from 'lucide-react';
import { Room } from '../context/HotelContext';
import './BookingModal.css';

interface BookingModalProps {
    room: Room;
    onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, onClose }) => {
    const { dispatch } = useHotel();
    const [bookingDetails, setBookingDetails] = useState({
        checkIn: '',
        checkOut: '',
        guests: 2,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBookingDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would be an API call
        const reservation = {
            id: Date.now().toString(),
            roomId: room.id,
            guestName: 'John Doe', // Placeholder for logged in user
            ...bookingDetails,
            guests: Number(bookingDetails.guests),
            status: 'pending' as 'pending',
        };
        dispatch({ type: 'ADD_RESERVATION', payload: reservation });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Book {room.name}</h2>
                    <button onClick={onClose} className="close-button">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label htmlFor="checkIn">
                            <Calendar size={18} /> Check-in
                        </label>
                        <input
                            type="date"
                            id="checkIn"
                            name="checkIn"
                            value={bookingDetails.checkIn}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="checkOut">
                            <Calendar size={18} /> Check-out
                        </label>
                        <input
                            type="date"
                            id="checkOut"
                            name="checkOut"
                            value={bookingDetails.checkOut}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="guests">
                            <Users size={18} /> Guests
                        </label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="1"
                            max={room.maxGuests}
                            value={bookingDetails.guests}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Confirm Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingModal;
