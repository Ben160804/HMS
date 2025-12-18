import React, { useState } from 'react';
import { useHotel } from '../../context/HotelContext';
import { Utensils, Leaf, Shirt, ConciergeBell, Plane, Car, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Services.css';

const Services: React.FC = () => {
  const { state, dispatch } = useHotel();
  const navigate = useNavigate();
  const [serviceRequest, setServiceRequest] = useState({
    serviceType: '',
    roomNumber: '',
    requests: '',
  });

  const getServiceIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'dining':
        return <Utensils size={32} />;
      case 'wellness':
        return <Leaf size={32} />;
      case 'housekeeping':
        return <Shirt size={32} />;
      case 'concierge':
        return <ConciergeBell size={32} />;
      case 'transportation':
        return <Car size={32} />;
      default:
        return <ConciergeBell size={32} />;
    }
  };

  const handleServiceRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.isCustomerLoggedIn) {
      if (serviceRequest.serviceType && serviceRequest.roomNumber) {
        const request = {
          id: Date.now().toString(),
          ...serviceRequest,
        };
        dispatch({ type: 'ADD_SERVICE_REQUEST', payload: request });
        alert('Service request submitted successfully!');
        setServiceRequest({ serviceType: '', roomNumber: '', requests: '' });
      }
    } else {
      navigate('/customer/login');
    }
  };

  const groupedServices = state.services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, typeof state.services>);

  return (
    <div className="services">
      <div className="container">
        {/* Hero Section */}
        <div className="services-hero">
          <div className="hero-content">
            <h1 className="hero-title">Premium Services</h1>
            <p className="hero-subtitle">
              Experience world-class amenities and personalized service during your stay
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <Utensils size={24} />
                </div>
                <span>Fine Dining</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <Leaf size={24} />
                </div>
                <span>Wellness Spa</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <ConciergeBell size={24} />
                </div>
                <span>24/7 Concierge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Services Overview */}
        <div className="services-overview">
          <div className="overview-stats">
            <div className="stat-card">
              <div className="stat-number">{state.services.length}</div>
              <div className="stat-label">Available Services</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Service Availability</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5★</div>
              <div className="stat-label">Service Rating</div>
            </div>
          </div>
        </div>

        {/* Services by Category */}
        <div className="services-content">
          {Object.entries(groupedServices).map(([category, services], categoryIndex) => (
            <div key={category} className="service-category" data-aos="fade-up" data-aos-delay={categoryIndex * 200}>
              <div className="category-header">
                <div className="category-icon">
                  {getServiceIcon(category)}
                </div>
                <div className="category-info">
                  <h2 className="category-title">{category}</h2>
                  <p className="category-description">
                    {category === 'dining' && 'Exquisite culinary experiences and fine dining options'}
                    {category === 'wellness' && 'Relaxation and rejuvenation services for your well-being'}
                    {category === 'housekeeping' && 'Professional housekeeping and maintenance services'}
                    {category === 'concierge' && 'Personalized assistance and local recommendations'}
                    {category === 'transportation' && 'Convenient transportation and travel arrangements'}
                  </p>
                </div>
              </div>
              
              <div className="services-grid">
                {services.map((service, index) => {
                  const getServiceImage = (category: string, serviceName: string) => {
                    const images = {
                      dining: [
                        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'
                      ],
                      wellness: [
                        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
                      ],
                      housekeeping: [
                        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
                      ],
                      concierge: [
                        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop'
                      ],
                      transportation: [
                        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
                        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'
                      ]
                    };
                    const categoryImages = images[category.toLowerCase() as keyof typeof images] || images.concierge;
                    return categoryImages[index % categoryImages.length];
                  };

                  return (
                    <div key={service.id} className="service-card" data-aos="fade-up" data-aos-delay={index * 100}>
                      <div className="service-image">
                        <img
                          src={getServiceImage(category, service.name)}
                          alt={service.name}
                          className="service-img"
                        />
                        <div className="service-overlay">
                          <div className="service-icon-overlay">
                            {getServiceIcon(category)}
                          </div>
                        </div>
                        {service.price > 0 && (
                          <div className="service-price-badge">
                            ₹{service.price}
                          </div>
                        )}
                      </div>
                      <div className="service-content">
                        <h3 className="service-name">{service.name}</h3>
                        <p className="service-description">{service.description}</p>
                        <div className="service-actions">
                          <button className="btn btn-outline service-btn">
                            Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Service Request Section */}
        <div className="service-request-section">
          <div className="request-container">
            <div className="request-header">
              <h2 className="request-title">Request a Service</h2>
              <p className="request-subtitle">
                Need assistance? Our dedicated team is here to help make your stay exceptional
              </p>
            </div>
            
            <div className="request-card">
              <form onSubmit={handleServiceRequest} className="request-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="serviceType" className="form-label">
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      className="form-select"
                      value={serviceRequest.serviceType}
                      onChange={(e) => setServiceRequest({ ...serviceRequest, serviceType: e.target.value })}
                      required
                    >
                      <option value="">Select a service...</option>
                      {state.services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="roomNumber" className="form-label">
                      Room Number
                    </label>
                    <input
                      type="text"
                      id="roomNumber"
                      name="roomNumber"
                      className="form-input"
                      placeholder="Enter your room number"
                      value={serviceRequest.roomNumber}
                      onChange={(e) => setServiceRequest({ ...serviceRequest, roomNumber: e.target.value })}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="requests" className="form-label">
                    Special Requests
                  </label>
                  <textarea
                    id="requests"
                    name="requests"
                    className="form-textarea"
                    rows={4}
                    placeholder="Any specific instructions or special requests?"
                    value={serviceRequest.requests}
                    onChange={(e) => setServiceRequest({ ...serviceRequest, requests: e.target.value })}
                  />
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary request-btn">
                    <Send size={18} />
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
