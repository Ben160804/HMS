import React, { useState } from 'react';
import { useHotel } from '../context/HotelContext';
import { X, User, DollarSign, Calendar } from 'lucide-react';
import './AddBillModal.css';

interface AddBillModalProps {
    onClose: () => void;
}

const AddBillModal: React.FC<AddBillModalProps> = ({ onClose }) => {
    const { state, dispatch } = useHotel();
    const [newBill, setNewBill] = useState({
        guestName: '',
        roomNumber: '',
        total: 0,
        subtotal: 0,
        tax: 0,
        dueDate: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewBill(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const bill = {
            id: Date.now().toString(),
            ...newBill,
            total: Number(newBill.total),
            subtotal: Number(newBill.subtotal),
            tax: Number(newBill.tax),
            createdAt: new Date().toISOString(),
            status: 'unpaid' as 'unpaid',
            items: [],
        };
        dispatch({ type: 'ADD_BILL', payload: bill });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Bill</h2>
                    <button onClick={onClose} className="close-button">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label htmlFor="guestName"><User size={18} /> Guest Name</label>
                        <input
                            type="text"
                            id="guestName"
                            name="guestName"
                            value={newBill.guestName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="roomNumber"><User size={18} /> Room Number</label>
                        <input
                            type="text"
                            id="roomNumber"
                            name="roomNumber"
                            value={newBill.roomNumber}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="total"><DollarSign size={18} /> Total</label>
                        <input
                            type="number"
                            id="total"
                            name="total"
                            value={newBill.total}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="subtotal"><DollarSign size={18} /> Subtotal</label>
                        <input
                            type="number"
                            id="subtotal"
                            name="subtotal"
                            value={newBill.subtotal}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="tax"><DollarSign size={18} /> Tax</label>
                        <input
                            type="number"
                            id="tax"
                            name="tax"
                            value={newBill.tax}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="dueDate"><Calendar size={18} /> Due Date</label>
                        <input
                            type="date"
                            id="dueDate"
                            name="dueDate"
                            value={newBill.dueDate}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Add Bill
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBillModal;
