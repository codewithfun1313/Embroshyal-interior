import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Phone, MapPin, Compass, ArrowRight, ChevronDown, Menu, X, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import MegaMenu from './MegaMenu';

export default function Header({ onOpenSearch, onOpenConsultation, onOpenAuth, onNavigateSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { totalCount, setIsCartOpen } = useCart();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Furniture', key: 'furniture' },
    { label: 'Home Interiors', key: 'interiors' },
    { label: 'Shop by Room', key: 'rooms' },
    { label: 'Collections', key: 'collections' },
    { label: 'New Arrivals', key: 'new-arrivals' },
    { label: 'Inspiration', key: 'inspiration' },
    { label: 'Offers', key: 'offers' }
  ];

  const handleNavClick = (key) => {
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
    onNavigateSection(key);
  };

  return (
    <header className="header-wrapper" onMouseLeave={() => setActiveMegaMenu(null)}>
      {/* Top Utility Bar */}
      <div className={`top-utility-bar ${isScrolled ? 'utility-bar-hidden' : ''}`}>
        <div className="utility-container">
          <div className="utility-left">
            <span className="utility-tag"><Sparkles size={12} className="text-gold" /> Free White-Glove Shipping On Orders Above ₹50,000</span>
            <span className="utility-divider">•</span>
            <span>15-Day Returns</span>
            <span className="utility-divider">•</span>
            <span>10-Year Warranty</span>
          </div>
          <div className="utility-right">
            <button className="utility-link" onClick={() => onNavigateSection('faq')}>Track Order</button>
            <span className="utility-divider">|</span>
            <button className="utility-link" onClick={() => onNavigateSection('stores')}>
              <MapPin size={12} /> Find a Store
            </button>
            <span className="utility-divider">|</span>
            <button className="utility-link" onClick={() => onNavigateSection('consultation')}>
              <Phone size={12} /> Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar - Perfect 3-Column Balanced Layout */}
      <nav className={`main-navbar ${isScrolled ? 'scrolled-navbar' : ''}`}>
        <div className="navbar-grid-wrapper">
          
          {/* 1. Left Column: Logo & Mobile Trigger */}
          <div className="nav-left-col">
            <button 
              className="mobile-menu-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <a href="#" className="brand-logo" onClick={(e) => { e.preventDefault(); onNavigateSection('home'); }}>
              <span className="brand-wordmark">EMBROSHYAL</span>
              <span className="brand-tagline">ATELIER & LIVING</span>
            </a>
          </div>

          {/* 2. Center Column: Navigation Links */}
          <div className="nav-center-col">
            <ul className="nav-links-list">
              {navLinks.map((item) => (
                <li 
                  key={item.key} 
                  className={`nav-item ${activeMegaMenu === item.key ? 'active-nav-item' : ''}`}
                  onMouseEnter={() => setActiveMegaMenu(item.key)}
                >
                  <button 
                    className="nav-btn"
                    onClick={() => handleNavClick(item.key)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={11} className="nav-chevron" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Right Column: Action Cluster + Consultation Button */}
          <div className="nav-right-col">
            <button 
              className="action-icon-btn" 
              onClick={onOpenSearch} 
              aria-label="Search" 
              title="Search collection"
            >
              <Search size={18} />
            </button>

            <button 
              className="action-icon-btn" 
              onClick={() => setIsWishlistOpen(true)} 
              aria-label="Wishlist"
              title="Saved pieces"
            >
              <Heart size={18} />
              {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
            </button>

            <button 
              className="action-icon-btn" 
              onClick={onOpenAuth} 
              aria-label="Account"
              title="Account & Orders"
            >
              <User size={18} />
            </button>

            <button 
              className="action-icon-btn cart-btn-icon" 
              onClick={() => setIsCartOpen(true)} 
              aria-label="Cart"
              title="Shopping Bag"
            >
              <ShoppingBag size={18} />
              {totalCount > 0 && <span className="action-badge cart-badge">{totalCount}</span>}
            </button>

            <button 
              className="header-cta-btn"
              onClick={onOpenConsultation}
            >
              Book Consultation
            </button>
          </div>

        </div>

        {/* Mega Menu Overlay */}
        {activeMegaMenu && (
          <MegaMenu 
            activeKey={activeMegaMenu} 
            onClose={() => setActiveMegaMenu(null)}
            onNavigate={(section) => {
              setActiveMegaMenu(null);
              onNavigateSection(section);
            }}
          />
        )}
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-header">
            <span 
              className="brand-wordmark" 
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateSection('home');
              }}
            >
              EMBROSHYAL
            </span>
            <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
          </div>
          <ul className="mobile-nav-list">
            {navLinks.map((item) => (
              <li key={item.key}>
                <button 
                  className="mobile-nav-link"
                  onClick={() => handleNavClick(item.key)}
                >
                  {item.label}
                  <ArrowRight size={16} />
                </button>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-footer">
            <button 
              className="btn-gold w-full mb-3"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
            >
              Book Free Consultation
            </button>
            <div className="mobile-utility-links">
              <button onClick={() => { setMobileMenuOpen(false); onNavigateSection('stores'); }}>Find a Store</button>
              <button onClick={() => { setMobileMenuOpen(false); onNavigateSection('faq'); }}>Track Order</button>
              <button onClick={() => { setMobileMenuOpen(false); onNavigateSection('faq'); }}>Customer Support</button>
            </div>
          </div>
        </div>
      )}

      {/* Header Inline Styles */}
      <style>{`
        .header-wrapper {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 900;
          background: var(--bg-primary);
        }

        .top-utility-bar {
          background-color: var(--bg-dark);
          color: var(--text-light-muted);
          font-size: 0.72rem;
          padding: 0.38rem 0;
          border-bottom: 1px solid var(--border-dark);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .utility-bar-hidden {
          height: 0;
          padding: 0;
          opacity: 0;
          border-bottom: none;
        }

        .utility-container {
          max-width: 1560px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          white-space: nowrap;
        }

        .utility-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .text-gold {
          color: var(--accent-gold);
        }

        .utility-tag {
          color: var(--text-light);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-weight: 500;
        }

        .utility-divider {
          color: var(--border-dark);
        }

        .utility-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .utility-link {
          background: none;
          border: none;
          color: var(--text-light-muted);
          font-size: 0.72rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          transition: color var(--transition-fast);
        }

        .utility-link:hover {
          color: var(--accent-gold);
        }

        /* 3-Column Grid Main Navbar */
        .main-navbar {
          background-color: rgba(250, 248, 245, 0.98);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-light);
          transition: all var(--transition-medium);
          position: relative;
        }

        .scrolled-navbar {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          background-color: rgba(255, 255, 255, 0.99);
        }

        .navbar-grid-wrapper {
          max-width: 1560px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          height: 70px;
          gap: 1.5rem;
        }

        .scrolled-navbar .navbar-grid-wrapper {
          height: 62px;
        }

        /* 1. Left Col */
        .nav-left-col {
          display: flex;
          align-items: center;
          gap: 1rem;
          justify-content: flex-start;
        }

        .brand-logo {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-decoration: none;
        }

        .brand-wordmark {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          letter-spacing: 0.22em;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1;
        }

        .brand-tagline {
          font-size: 0.52rem;
          letter-spacing: 0.32em;
          font-weight: 600;
          color: var(--accent-gold);
          margin-top: 3px;
          text-transform: uppercase;
        }

        /* 2. Center Col: Centered Nav Links */
        .nav-center-col {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .nav-links-list {
          display: flex;
          align-items: center;
          justify-content: center;
          list-style: none;
          gap: clamp(0.6rem, 1.2vw, 1.4rem);
          margin: 0;
          padding: 0;
          white-space: nowrap;
        }

        .nav-item {
          position: relative;
        }

        .nav-btn {
          background: none;
          border: none;
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.6rem 0.25rem;
          display: inline-flex;
          align-items: center;
          gap: 0.22rem;
          transition: color var(--transition-fast);
          white-space: nowrap;
        }

        .nav-chevron {
          transition: transform var(--transition-fast);
          opacity: 0.45;
        }

        .nav-item:hover .nav-btn,
        .active-nav-item .nav-btn {
          color: var(--accent-gold);
        }

        .nav-item:hover .nav-chevron,
        .active-nav-item .nav-chevron {
          transform: rotate(180deg);
          opacity: 1;
          color: var(--accent-gold);
        }

        /* 3. Right Col: Action Icons & Unified CTA */
        .nav-right-col {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.65rem;
          white-space: nowrap;
        }

        .action-icon-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          transition: all var(--transition-fast);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .action-icon-btn:hover {
          color: var(--accent-gold);
          background-color: var(--bg-secondary);
        }

        .action-badge {
          position: absolute;
          top: 0px;
          right: 0px;
          background-color: var(--accent-clay);
          color: #FFF;
          font-size: 0.6rem;
          font-weight: 700;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-badge {
          background-color: var(--bg-dark);
        }

        .header-cta-btn {
          height: 38px;
          padding: 0 1.35rem;
          background-color: #C29B38;
          color: #161412;
          border: 1px solid #C29B38;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: var(--radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          margin-left: 0.4rem;
          box-shadow: 0 4px 14px rgba(194, 155, 56, 0.25);
          transition: all var(--transition-medium);
        }

        .header-cta-btn:hover {
          background-color: #D4AB47;
          border-color: #D4AB47;
          color: #161412;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(194, 155, 56, 0.4);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        @media (max-width: 1180px) {
          .nav-links-list {
            gap: 0.6rem;
          }
          .nav-btn {
            font-size: 0.77rem;
          }
          .header-cta-btn {
            padding: 0 0.9rem;
            font-size: 0.68rem;
          }
        }

        @media (max-width: 1024px) {
          .navbar-grid-wrapper {
            grid-template-columns: 1fr auto;
          }
          .nav-center-col {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
          .header-cta-btn {
            display: none;
          }
          .top-utility-bar {
            display: none;
          }
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          left: 0;
          width: 85%;
          max-width: 360px;
          height: 100vh;
          background: var(--bg-card);
          z-index: 9999;
          box-shadow: var(--shadow-dark);
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
          animation: slideInRight 0.3s ease;
        }

        .mobile-drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .mobile-nav-list {
          list-style: none;
          padding: 1.5rem 0;
          flex: 1;
          overflow-y: auto;
        }

        .mobile-nav-link {
          width: 100%;
          background: none;
          border: none;
          text-align: left;
          padding: 0.9rem 0;
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--text-primary);
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-light);
          cursor: pointer;
        }

        .mobile-drawer-footer {
          padding-top: 1rem;
          border-top: 1px solid var(--border-light);
        }

        .mobile-utility-links {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
        }

        .mobile-utility-links button {
          background: none;
          border: none;
          font-size: 0.75rem;
          color: var(--text-secondary);
          cursor: pointer;
        }
      `}</style>
    </header>
  );
}
