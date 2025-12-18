import React, { useState } from 'react';
import { useHotel } from '../../context/HotelContext';
import { CreditCard, Download, Calendar, User, MapPin } from 'lucide-react';
import { generateInvoicePDF } from '../../utils/pdfGenerator';
import './Bill.css';

const Bill: React.FC = () => {
  const { state, dispatch } = useHotel();
  const [isPaying, setIsPaying] = useState(false);
  
  // In a real app, this would be based on the logged-in user's reservation
  const currentBill = state.bills[0]; // Using the first bill as example

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  const handleDownloadPDF = () => {
    if (currentBill) {
      generateInvoicePDF(currentBill);
    }
  };

  const handlePayment = () => {
    if (currentBill) {
      setIsPaying(true);
      setTimeout(() => {
        dispatch({ type: 'UPDATE_BILL', payload: { id: currentBill.id, updates: { status: 'paid' } } });
        setIsPaying(false);
      }, 2000);
    }
  };

  if (!currentBill) {
    return (
      <div className="bill">
        <div className="container">
          <div className="no-bill">
            <h2>No Bill Found</h2>
            <p>You don't have any active bills at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bill">
      <div className="container">
        {/* Hero Section */}
        <div className="bill-hero">
          <div className="hero-content">
            <h1 className="hero-title">Your Invoice</h1>
            <p className="hero-subtitle">
              Review your bill details and manage your payment
            </p>
            <div className="bill-status">
              <div className={`status-badge status-${currentBill.status}`}>
                {currentBill.status === 'unpaid' ? 'Payment Pending' : 'Payment Complete'}
              </div>
            </div>
          </div>
        </div>

        {/* Bill Summary Cards */}
        <div className="bill-summary">
          <div className="summary-cards">
            <div className="summary-card">
              <div className="card-icon">
                <User size={24} />
              </div>
              <div className="card-content">
                <h3>Guest</h3>
                <p>{currentBill.guestName}</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="card-icon">
                <MapPin size={24} />
              </div>
              <div className="card-content">
                <h3>Room</h3>
                <p>{currentBill.roomNumber}</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="card-icon">
                <Calendar size={24} />
              </div>
              <div className="card-content">
                <h3>Due Date</h3>
                <p>{formatDate(currentBill.dueDate)}</p>
              </div>
            </div>
            <div className="summary-card total-card">
              <div className="card-icon">
                <CreditCard size={24} />
              </div>
              <div className="card-content">
                <h3>Total Amount</h3>
                <p className="total-amount">{formatCurrency(currentBill.total)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bill Details */}
        <div className="bill-details-section">
          <div className="bill-card">
            {/* Bill Header */}
            <div className="bill-card-header">
              <div className="hotel-info">
                <h2 className="hotel-name">SereneScape Hotel</h2>
                <p className="hotel-subtitle">Luxury Accommodation & Services</p>
                <div className="hotel-details">
                  <p>123 Luxury Avenue, Premium District</p>
                  <p>Phone: +1 (555) 123-4567 | Email: info@serenescape.com</p>
                </div>
              </div>
              <div className="invoice-info">
                <div className="invoice-number">
                  <span className="invoice-label">Invoice #</span>
                  <span className="invoice-value">{currentBill.id}</span>
                </div>
                <div className="invoice-date">
                  <span className="date-label">Date:</span>
                  <span className="date-value">{formatDate(currentBill.createdAt)}</span>
                </div>
              </div>
            </div>

            {/* Bill Items */}
            <div className="bill-items">
              <div className="items-header">
                <h3>Bill Items</h3>
              </div>
              <div className="items-table">
                <div className="table-header">
                  <div className="col-description">Description</div>
                  <div className="col-quantity">Qty</div>
                  <div className="col-price">Unit Price</div>
                  <div className="col-total">Total</div>
                </div>
                {currentBill.items.map((item, index) => (
                  <div key={item.id} className="table-row" data-aos="fade-up" data-aos-delay={index * 50}>
                    <div className="col-description">
                      <span className="item-name">{item.description}</span>
                    </div>
                    <div className="col-quantity">
                      <span className="quantity-badge">{item.quantity}</span>
                    </div>
                    <div className="col-price">{formatCurrency(item.unitPrice)}</div>
                    <div className="col-total">{formatCurrency(item.total)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bill Totals */}
            <div className="bill-totals">
              <div className="totals-section">
                <div className="total-row">
                  <span className="total-label">Subtotal</span>
                  <span className="total-value">{formatCurrency(currentBill.subtotal)}</span>
                </div>
                <div className="total-row">
                  <span className="total-label">Taxes (10%)</span>
                  <span className="total-value">{formatCurrency(currentBill.tax)}</span>
                </div>
                <div className="total-row final-total">
                  <span className="total-label">Total Due</span>
                  <span className="total-value">{formatCurrency(currentBill.total)}</span>
                </div>
              </div>
            </div>

            {/* Payment Actions */}
            <div className="bill-actions">
              <div className="action-buttons">
                <button className="btn btn-secondary" onClick={handleDownloadPDF}>
                  <Download size={18} />
                  Download PDF
                </button>
                {currentBill.status === 'unpaid' && (
                  <button className="btn btn-primary" onClick={handlePayment} disabled={isPaying}>
                    {isPaying ? (
                      <>
                        <div className="spinner" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard size={18} />
                        Proceed to Payment
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bill;
