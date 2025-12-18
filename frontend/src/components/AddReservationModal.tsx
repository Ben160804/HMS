import React, { useState } from 'react';
import { useHotel } from '../context/HotelContext';
import { X, Calendar, Users, Bed } from 'lucide-react';
import './AddReservationModal.css';

interface AddReservationModalProps {
    onClose: () => void;
}

const AddReservationModal: React.FC<AddReservationModalProps> = ({ onClose }) => {
    const { state, dispatch } = useHotel();
    const [newReservation, setNewReservation] = useState({
        roomId: '',
        guestName: '',
        checkIn: '',
        checkOut: '',
        guests: 1,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewReservation(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const reservation = {
            id: Date.now().toString(),
            ...newReservation,
            guests: Number(newReservation.guests),
            status: 'confirmed' as 'confirmed',
        };
        dispatch({ type: 'ADD_RESERVATION', payload: reservation });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Reservation</h2>
                    <button onClick={onClose} className="close-button">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label htmlFor="roomId"><Bed size={18} /> Room</label>
                        <select
                            id="roomId"
                            name="roomId"
                            value={newReservation.roomId}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select a room</option>
                            {state.rooms.map(room => (
                                <option key={room.id} value={room.id}>
                                    {room.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="guestName"><Users size={18} /> Guest Name</label>
                        <input
                            type="text"
                            id="guestName"
                            name="guestName"
                            value={newReservation.guestName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="checkIn"><Calendar size={18} /> Check-in</label>
                        <input
                            type="date"
                            id="checkIn"
                            name="checkIn"
                            value={newReservation.checkIn}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="checkOut"><Calendar size={18} /> Check-out</label>
                        <input
                            type="date"
                            id="checkOut"
                            name="checkOut"
                            value={newReservation.checkOut}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="guests"><Users size={18} /> Guests</label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="1"
                            value={newReservation.guests}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Add Reservation
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddReservationModal;
