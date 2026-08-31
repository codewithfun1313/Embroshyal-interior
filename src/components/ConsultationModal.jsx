import React, { useState } from 'react';
import { X, Sparkles, Calendar, CheckCircle2, ArrowRight, Clock, ShieldCheck, MapPin } from 'lucide-react';

export default function ConsultationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Mumbai',
    roomType: 'Complete Home Interior',
    budget: '₹15L – ₹30L',
    preferredDate: '',
    preferredSlot: 'Morning (11:00 AM – 2:00 PM)',
    floorPlanNote: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="consult-modal-box animate-fade" onClick={(e) => e.stopPropagation()}>
        
        <button className="consult-close-btn" onClick={onClose} aria-label="Close consultation modal">
          <X size={24} />
        </button>

        {step === 1 ? (
          <form className="consult-modal-form" onSubmit={handleSubmit}>
            <div className="consult-modal-top">
              <span className="section-label">Complimentary 3D Consultation</span>
              <h2 className="editorial-heading-2">Design Your Dream Sanctuary</h2>
              <p className="editorial-subheading">
                Schedule a 1-on-1 session with our senior interior architects. Available in-studio, on-site or via 3D virtual meet.
              </p>
            </div>

            <div className="consult-grid-2">
              <div className="form-group">
                <label>Your Name *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Radhika Singhania"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Contact Number *</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="+91 98200 12345"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="consult-grid-2">
              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  required 
                  placeholder="radhika@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>City *</label>
                <select 
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="New Delhi">New Delhi & NCR</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Pune">Pune</option>
                  <option value="Goa">Goa</option>
                  <option value="Other">Other City</option>
                </select>
              </div>
            </div>

            <div className="consult-grid-2">
              <div className="form-group">
                <label>Scope of Design *</label>
                <select 
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                >
                  <option value="Complete Home Interior">Complete Home Interior (3BHK / 4BHK / Villa)</option>
                  <option value="Modular Kitchen Suite">Modular Kitchen Suite</option>
                  <option value="Living & Dining Lounge">Living & Dining Lounge</option>
                  <option value="Master Bedroom & Walk-in Closet">Master Bedroom & Walk-in Closet</option>
                  <option value="Commercial / Office Suite">Commercial / Executive Office</option>
                </select>
              </div>

              <div className="form-group">
                <label>Estimated Project Budget *</label>
                <select 
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                >
                  <option value="₹5L – ₹15L">₹5L – ₹15L (Room or Modular Kitchen)</option>
                  <option value="₹15L – ₹30L">₹15L – ₹30L (Complete 2BHK/3BHK)</option>
                  <option value="₹30L – ₹60L">₹30L – ₹60L (Luxury Penthouse)</option>
                  <option value="₹60L+">₹60L+ (Bespoke Villa / Estate)</option>
                </select>
              </div>
            </div>

            <div className="consult-grid-2">
              <div className="form-group">
                <label>Preferred Date</label>
                <input 
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Time Window</label>
                <select 
                  value={formData.preferredSlot}
                  onChange={(e) => setFormData({ ...formData, preferredSlot: e.target.value })}
                >
                  <option value="Morning (11:00 AM – 2:00 PM)">Morning (11:00 AM – 2:00 PM)</option>
                  <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                  <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-gold w-full mt-3">
              Confirm 3D Design Session <ArrowRight size={16} />
            </button>

            <div className="consult-trust-footer">
              <span>✓ Includes 3D VR renders</span>
              <span>•</span>
              <span>✓ Laser site measurement</span>
              <span>•</span>
              <span>✓ Zero consultation fees</span>
            </div>
          </form>
        ) : (
          <div className="consult-confirmation-pane animate-fade text-center">
            <div className="consult-success-badge">
              <Sparkles size={36} className="text-gold" />
            </div>

            <h2 className="confirmation-title font-serif">Consultation Booked Successfully</h2>
            <p className="confirmation-sub">
              Thank you, <strong>{formData.name}</strong>. Your appointment for <strong>{formData.roomType}</strong> in <strong>{formData.city}</strong> has been scheduled.
            </p>

            <div className="consult-summary-card">
              <div className="conf-row">
                <span>Selected Slot:</span>
                <strong>{formData.preferredDate || 'Upcoming Earliest'} • {formData.preferredSlot}</strong>
              </div>
              <div className="conf-row">
                <span>Assigned Architect:</span>
                <span>Senior Spatial Architect, Embroshyal Atelier</span>
              </div>
              <div className="conf-row">
                <span>Consultation Mode:</span>
                <span>Flagship Studio Gallery & 3D Interactive Virtual Deck</span>
              </div>
            </div>

            <button className="btn-primary mt-3" onClick={onClose}>
              Return to Website
            </button>
          </div>
        )}

      </div>

      <style>{`
        .consult-modal-box {
          background: var(--bg-card);
          width: 90%;
          max-width: 720px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: var(--radius-sm);
          padding: 3rem;
          position: relative;
          box-shadow: var(--shadow-dark);
        }

        @media (max-width: 600px) {
          .consult-modal-box {
            padding: 2rem 1.5rem;
          }
        }

        .consult-close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .consult-modal-top {
          margin-bottom: 2rem;
        }

        .consult-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 550px) {
          .consult-grid-2 {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }

        .consult-trust-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 1.25rem;
          flex-wrap: wrap;
        }

        .consult-success-badge {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(194, 155, 56, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }

        .consult-summary-card {
          background: var(--bg-secondary);
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin: 1.5rem 0;
        }
      `}</style>
    </div>
  );
}
