import React, { useState } from 'react';
import { useHotel } from '../../context/HotelContext';
import { Search, Filter, Edit, Check, X, Eye, Plus } from 'lucide-react';
import AddReservationModal from '../../components/AddReservationModal';
import './AdminReservations.css';

const AdminReservations: React.FC = () => {
  const { state, dispatch } = useHotel();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getRoomName = (roomId: string) => {
    const room = state.rooms.find(r => r.id === roomId);
    return room ? room.name : 'Unknown Room';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleStatusUpdate = (reservationId: string, newStatus: string) => {
    dispatch({
      type: 'UPDATE_RESERVATION',
      payload: {
        id: reservationId,
        updates: { status: newStatus as any }
      }
    });
  };

  const filteredReservations = state.reservations.filter(reservation => {
    const matchesSearch = reservation.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getRoomName(reservation.roomId).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusActions = (reservation: any) => {
    switch (reservation.status) {
      case 'pending':
        return (
          <button
            className="btn btn-sm btn-primary"
            onClick={() => handleStatusUpdate(reservation.id, 'confirmed')}
          >
            <Check size={16} />
            Approve
          </button>
        );
      case 'confirmed':
        return (
          <button
            className="btn btn-sm btn-primary"
            onClick={() => handleStatusUpdate(reservation.id, 'checked-in')}
          >
            <Check size={16} />
            Check In
          </button>
        );
      case 'checked-in':
        return (
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => handleStatusUpdate(reservation.id, 'checked-out')}
          >
            <X size={16} />
            Check Out
          </button>
        );
      default:
        return (
          <button className="btn btn-sm btn-outline">
            <Eye size={16} />
            View
          </button>
        );
    }
  };

  return (
    <div className="admin-reservations">
      <div className="reservations-header">
        <h1 className="reservations-title">Manage Reservations</h1>
        <p className="reservations-subtitle">
          View and manage all hotel reservations
        </p>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          Add Reservation
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filters-card">
          <div className="search-group">
            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search by guest name or room..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <Filter size={20} className="filter-icon" />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="checked-in">Checked In</option>
              <option value="checked-out">Checked Out</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="reservations-table-section">
        <div className="table-card">
          <div className="table-container">
            <table className="reservations-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Guest Name</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Room Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map((reservation) => (
                  <tr key={reservation.id}>
                    <td className="room-cell">
                      <div className="room-info">
                        <span className="room-number">Room {reservation.roomId}</span>
                      </div>
                    </td>
                    <td className="guest-cell">
                      <div className="guest-info">
                        <span className="guest-name">{reservation.guestName}</span>
                        <span className="guest-guests">{reservation.guests} guests</span>
                      </div>
                    </td>
                    <td className="date-cell">{formatDate(reservation.checkIn)}</td>
                    <td className="date-cell">{formatDate(reservation.checkOut)}</td>
                    <td className="type-cell">{getRoomName(reservation.roomId)}</td>
                    <td className="status-cell">
                      <span className={`status status-${reservation.status}`}>
                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1).replace('-', ' ')}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <div className="action-buttons">
                        {getStatusActions(reservation)}
                        <button className="btn btn-sm btn-outline">
                          <Edit size={16} />
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredReservations.length === 0 && (
            <div className="no-reservations">
              <p>No reservations found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
      {isModalOpen && <AddReservationModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default AdminReservations;
