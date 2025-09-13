import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useHotel } from '../context/HotelContext';
import { Menu, X, User, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state, dispatch } = useHotel();
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isLoginPage = location.pathname === '/admin/login';

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT_ADMIN' });
    setIsMenuOpen(false);
  };

  const guestNavItems = [
    { path: '/customer', label: 'Home' },
    { path: '/customer/rooms', label: 'Rooms' },
    { path: '/customer/services', label: 'Services' },
    { path: '/customer/reviews', label: 'Reviews' },
    { path: '/customer/bill', label: 'My Bill' },
  ];

  const adminNavItems = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/reservations', label: 'Reservations' },
    { path: '/admin/billing', label: 'Billing' },
    { path: '/admin/services', label: 'Services' },
    { path: '/admin/reports', label: 'Reports' },
    { path: '/admin/feedback', label: 'Feedback' },
  ];

  const navItems = isAdminRoute ? adminNavItems : guestNavItems;

  if (isLoginPage) {
    return null;
  }

  return (
    <nav className={`navbar ${isAdminRoute ? 'admin-navbar' : ''}`}>
      <div className="navbar-container">
        <Link to={isAdminRoute ? '/admin/dashboard' : '/customer'} className="navbar-logo">
          SereneScape
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-nav desktop-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          
          {isAdminRoute ? (
            <button onClick={handleLogout} className="nav-link logout-btn">
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <Link to="/admin/login" className="nav-link admin-link">
              <User size={18} />
              Admin
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          
          {isAdminRoute ? (
            <button onClick={handleLogout} className="mobile-nav-link logout-btn">
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <Link 
              to="/admin/login" 
              className="mobile-nav-link admin-link"
              onClick={() => setIsMenuOpen(false)}
            >
              <User size={18} />
              Admin
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
