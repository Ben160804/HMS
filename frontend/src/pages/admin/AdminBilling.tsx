import React, { useState } from 'react';
import { useHotel } from '../../context/HotelContext';
import { Search, Filter, Eye, Send, Download, DollarSign, Plus } from 'lucide-react';
import { generateInvoicePDF } from '../../utils/pdfGenerator';
import AddBillModal from '../../components/AddBillModal';
import './AdminBilling.css';

const AdminBilling: React.FC = () => {
  const { state, dispatch } = useHotel();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleStatusUpdate = (billId: string, newStatus: string) => {
    dispatch({
      type: 'UPDATE_BILL',
      payload: {
        id: billId,
        updates: { status: newStatus as any }
      }
    });
  };
  
  const handleDownloadPDF = (bill: any) => {
    generateInvoicePDF(bill);
  };

  const filteredBills = state.bills.filter(bill => {
    const matchesSearch = bill.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || bill.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusActions = (bill: any) => {
    switch (bill.status) {
      case 'unpaid':
        return (
          <button
            className="btn btn-sm btn-primary"
            onClick={() => handleStatusUpdate(bill.id, 'paid')}
          >
            <Send size={16} />
            Send Reminder
          </button>
        );
      case 'paid':
        return (
          <button className="btn btn-sm btn-outline">
            <Eye size={16} />
            View Invoice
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
    <div className="admin-billing">
      <div className="billing-header">
        <h1 className="billing-title">Billing Management</h1>
        <p className="billing-subtitle">
          Manage invoices and billing for all guests
        </p>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          Add Bill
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
                placeholder="Search by guest name or invoice ID..."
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
              <option value="unpaid">Unpaid</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
      </div>

      {/* Billing Table */}
      <div className="billing-table-section">
        <div className="table-card">
          <div className="table-container">
            <table className="billing-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Guest Name</th>
                  <th>Room No.</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((bill) => (
                  <tr key={bill.id}>
                    <td className="invoice-cell">
                      <div className="invoice-info">
                        <span className="invoice-id">{bill.id}</span>
                        <span className="invoice-date">{formatDate(bill.createdAt)}</span>
                      </div>
                    </td>
                    <td className="guest-cell">
                      <div className="guest-info">
                        <span className="guest-name">{bill.guestName}</span>
                        <span className="guest-room">Room {bill.roomNumber}</span>
                      </div>
                    </td>
                    <td className="room-cell">{bill.roomNumber}</td>
                    <td className="amount-cell">
                      <div className="amount-info">
                        <span className="amount-value">{formatCurrency(bill.total)}</span>
                        <span className="amount-subtotal">Subtotal: {formatCurrency(bill.subtotal)}</span>
                      </div>
                    </td>
                    <td className="date-cell">{formatDate(bill.dueDate)}</td>
                    <td className="status-cell">
                      <span className={`status status-${bill.status}`}>
                        {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <div className="action-buttons">
                        {getStatusActions(bill)}
                        <button className="btn btn-sm btn-outline" onClick={() => handleDownloadPDF(bill)}>
                          <Download size={16} />
                          PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBills.length === 0 && (
            <div className="no-bills">
              <p>No bills found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
      {isModalOpen && <AddBillModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default AdminBilling;
