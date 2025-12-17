import React, { useState } from 'react';
import { useHotel } from '../context/HotelContext';
import { X } from 'lucide-react';
import './AddServiceModal.css';

interface AddServiceModalProps {
    onClose: () => void;
}

const AddServiceModal: React.FC<AddServiceModalProps> = ({ onClose }) => {
    const { dispatch } = useHotel();
    const [newService, setNewService] = useState({
        name: '',
        description: '',
        price: 0,
        category: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewService(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would be an API call
        const service = {
            id: Date.now().toString(),
            ...newService,
            price: Number(newService.price),
        };
        dispatch({ type: 'ADD_SERVICE', payload: service });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Service</h2>
                    <button onClick={onClose} className="close-button">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label htmlFor="name">Service Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={newService.name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={newService.description}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={newService.price}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            id="category"
                            name="category"
                            value={newService.category}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select a category</option>
                            <option value="Dining">Dining</option>
                            <option value="Wellness">Wellness</option>
                            <option value="Housekeeping">Housekeeping</option>
                            <option value="Concierge">Concierge</option>
                            <option value="Transportation">Transportation</option>
                        </select>
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Add Service
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddServiceModal;
