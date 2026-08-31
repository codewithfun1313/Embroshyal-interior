import React from 'react';
import ProjectsPortfolio from '../components/ProjectsPortfolio';
import BeforeAfter from '../components/BeforeAfter';

export default function ProjectsPage({ onNavigate, onOpenConsultation }) {
  return (
    <div className="page-wrapper animate-fade">
      <div className="projects-page-hero">
        <div className="container">
          <div className="breadcrumb-trail">
            <button onClick={() => onNavigate('home')}>Home</button>
            <span>/</span>
            <span>Completed Works</span>
          </div>
          <span className="section-label text-gold">Portfolio of Living Spaces</span>
          <h1 className="editorial-heading-1 text-white">Spaces We've Created</h1>
          <p className="proj-page-sub">
            From seaface penthouses in Mumbai to tranquil courtyard villas in Bengaluru, explore case studies of residences transformed by Embroshyal.
          </p>
        </div>
      </div>

      <ProjectsPortfolio onOpenConsultation={onOpenConsultation} />
      <BeforeAfter onOpenConsultation={onOpenConsultation} />

      <style>{`
        .projects-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .proj-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }
      `}</style>
    </div>
  );
}
