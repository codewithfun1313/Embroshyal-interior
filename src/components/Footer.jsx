import React, { useState } from 'react';
import { ArrowRight, Send, Sparkles, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigateSection, onOpenConsultation }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="luxury-footer">
      
      {/* Top Newsletter & Brand Bar */}
      <div className="footer-top-strip">
        <div className="container footer-top-container">
          
          <div className="footer-brand-side">
            <span 
              className="brand-wordmark text-white" 
              style={{ cursor: 'pointer' }}
              onClick={() => onNavigateSection('home')}
            >
              EMBROSHYAL
            </span>
            <p className="footer-brand-mission">
              “Beautifully designed products for beautifully lived spaces.”
            </p>
          </div>

          <div className="footer-newsletter-side">
            <h4 className="font-serif text-white">Join the Embroshyal Private Journal</h4>
            <p className="newsletter-sub">Receive seasonal lookbooks, preview invitations, and interior architectural insights.</p>

            {subscribed ? (
              <div className="newsletter-success animate-fade">
                <Sparkles size={16} className="text-gold" />
                <span>Thank you for joining our private circle.</span>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  required 
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Main Multi-Column Links Section */}
      <div className="container footer-main-columns">
        
        {/* Col 1: Shop */}
        <div className="footer-col">
          <h4 className="footer-col-title">Shop Furniture</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigateSection('furniture')}>Living Room Furniture</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Bedroom Suites</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Dining Tables & Chairs</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Home Office Desks</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Kids Room Furniture</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Outdoor & Balcony</button></li>
            <li><button onClick={() => onNavigateSection('furniture')}>Storage & Consoles</button></li>
            <li><button onClick={() => onNavigateSection('new-arrivals')}>New Arrivals</button></li>
            <li><button onClick={() => onNavigateSection('bestsellers')}>Bestsellers</button></li>
            <li><button onClick={() => onNavigateSection('offers')}>Exclusive Offers</button></li>
          </ul>
        </div>

        {/* Col 2: Interiors */}
        <div className="footer-col">
          <h4 className="footer-col-title">Turnkey Interiors</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigateSection('interiors')}>Complete Home Interiors</button></li>
            <li><button onClick={() => onNavigateSection('interiors')}>Modular Kitchens</button></li>
            <li><button onClick={() => onNavigateSection('interiors')}>Bespoke Wardrobes</button></li>
            <li><button onClick={() => onNavigateSection('interiors')}>Living Room Design</button></li>
            <li><button onClick={() => onNavigateSection('interiors')}>Master Bedroom Suites</button></li>
            <li><button onClick={() => onNavigateSection('interiors')}>Custom Space Solutions</button></li>
            <li><button onClick={onOpenConsultation}>Book 3D Design Session</button></li>
            <li><button onClick={() => onNavigateSection('transformations')}>Before & After Gallery</button></li>
          </ul>
        </div>

        {/* Col 3: Inspiration */}
        <div className="footer-col">
          <h4 className="footer-col-title">Inspiration & Ideas</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigateSection('inspiration')}>Design Trends 2026</button></li>
            <li><button onClick={() => onNavigateSection('inspiration')}>Material Buying Guides</button></li>
            <li><button onClick={() => onNavigateSection('inspiration')}>Living Room Styling Tips</button></li>
            <li><button onClick={() => onNavigateSection('inspiration')}>Space-Saving Solutions</button></li>
            <li><button onClick={() => onNavigateSection('projects')}>Completed Home Projects</button></li>
            <li><button onClick={() => onNavigateSection('stories')}>Customer Stories</button></li>
            <li><button onClick={() => onNavigateSection('inspiration')}>Furniture Care Guide</button></li>
          </ul>
        </div>

        {/* Col 4: Business & Trade */}
        <div className="footer-col">
          <h4 className="footer-col-title">Business & Trade</h4>
          <ul className="footer-links-list">
            <li><button onClick={onOpenConsultation}>Architect & Designer Program</button></li>
            <li><button onClick={onOpenConsultation}>Commercial Office Projects</button></li>
            <li><button onClick={onOpenConsultation}>Luxury Hospitality Solutions</button></li>
            <li><button onClick={onOpenConsultation}>Bulk & Real Estate Projects</button></li>
            <li><button onClick={onOpenConsultation}>Corporate Gifting</button></li>
            <li><button onClick={onOpenConsultation}>Custom Fabrication</button></li>
          </ul>
        </div>

        {/* Col 5: Help & Support */}
        <div className="footer-col">
          <h4 className="footer-col-title">Help & Support</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigateSection('faq')}>Order Tracking</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>Frequently Asked Questions</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>Delivery Timelines</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>15-Day Return Policy</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>10-Year Warranty Terms</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>White-Glove Installation</button></li>
            <li><button onClick={onOpenConsultation}>Contact Support</button></li>
          </ul>
        </div>

        {/* Col 6: About Embroshyal */}
        <div className="footer-col">
          <h4 className="footer-col-title">About Embroshyal</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigateSection('collections')}>Our Atelier Story</button></li>
            <li><button onClick={() => onNavigateSection('craftsmanship')}>Artisanal Craftsmanship</button></li>
            <li><button onClick={() => onNavigateSection('craftsmanship')}>Sustainable Sourcing</button></li>
            <li><button onClick={() => onNavigateSection('stores')}>Experience Centres</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>Press & Media</button></li>
            <li><button onClick={() => onNavigateSection('faq')}>Careers</button></li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          
          <div className="footer-copyright">
            © 2026 EMBROSHYAL Atelier & Living Ltd. All Rights Reserved.
          </div>

          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <span className="legal-dot">•</span>
            <a href="#">Terms & Conditions</a>
            <span className="legal-dot">•</span>
            <a href="#">Shipping Policy</a>
            <span className="legal-dot">•</span>
            <a href="#">Return Policy</a>
            <span className="legal-dot">•</span>
            <a href="#">Cookie Policy</a>
          </div>

          <div className="footer-social-icons">
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>

        </div>
      </div>

      <style>{`
        .luxury-footer {
          background-color: var(--bg-dark);
          color: var(--text-light);
          border-top: 1px solid var(--border-dark);
        }

        .footer-top-strip {
          padding: 4.5rem 0 3.5rem;
          border-bottom: 1px solid var(--border-dark);
        }

        .footer-top-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .footer-top-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .text-white {
          color: #FFF;
        }

        .footer-brand-mission {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: #D2CCC4;
          font-style: italic;
          margin-top: 0.75rem;
          max-width: 480px;
          line-height: 1.4;
        }

        .newsletter-sub {
          font-size: 0.85rem;
          color: #A8A29A;
          margin: 0.35rem 0 1.25rem;
        }

        .newsletter-form {
          display: flex;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-sm);
          overflow: hidden;
          max-width: 460px;
        }

        .newsletter-form input {
          flex: 1;
          background: none;
          border: none;
          padding: 0.85rem 1.2rem;
          color: #FFF;
          font-size: 0.88rem;
        }

        .newsletter-form input:focus {
          outline: none;
        }

        .newsletter-submit-btn {
          background: var(--accent-gold);
          color: #111;
          border: none;
          padding: 0 1.4rem;
          cursor: pointer;
          transition: background var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .newsletter-submit-btn:hover {
          background: var(--accent-gold-hover);
        }

        .newsletter-success {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: var(--accent-gold);
          padding: 0.75rem 0;
        }

        .footer-main-columns {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 2rem;
          padding: 4.5rem 0 3.5rem;
        }

        @media (max-width: 1200px) {
          .footer-main-columns {
            grid-template-columns: repeat(3, 1fr);
            gap: 2.5rem;
          }
        }

        @media (max-width: 650px) {
          .footer-main-columns {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }

        .footer-col-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: #FFF;
          margin-bottom: 1.25rem;
          font-weight: 500;
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-links-list button {
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          font-size: 0.82rem;
          color: #A8A29A;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .footer-links-list button:hover {
          color: var(--accent-gold);
        }

        .footer-bottom-bar {
          background: #110F0E;
          padding: 1.75rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.78rem;
          color: #88827A;
        }

        .footer-bottom-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .footer-legal-links {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .footer-legal-links a:hover {
          color: var(--accent-gold);
        }

        .legal-dot {
          color: #444;
        }

        .footer-social-icons {
          display: flex;
          gap: 1rem;
        }

        .footer-social-icons a {
          color: #A8A29A;
          transition: color var(--transition-fast);
        }

        .footer-social-icons a:hover {
          color: var(--accent-gold);
        }
      `}</style>
    </footer>
  );
}
