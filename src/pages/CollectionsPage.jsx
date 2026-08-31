import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import { signatureCollections, products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function CollectionsPage({ onQuickViewProduct, onNavigate }) {
  const { addToCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className="page-wrapper animate-fade">
      
      {/* Banner */}
      <div className="collections-page-hero">
        <div className="container">
          <div className="breadcrumb-trail">
            <button onClick={() => onNavigate('home')}>Home</button>
            <span>/</span>
            <span>Signature Collections</span>
          </div>
          <span className="section-label text-gold">The Embroshyal Edit</span>
          <h1 className="editorial-heading-1 text-white">Curated Design Philosophies</h1>
          <p className="collections-page-sub">
            Four distinct design narratives celebrating architectural minimalism, enduring heritage forms, organic modern warmth and bespoke material luxury.
          </p>
        </div>
      </div>

      <div className="container section-padding">
        
        {/* Collections Stack */}
        <div className="collections-stack">
          {signatureCollections.map((coll, idx) => {
            const collProducts = products.filter(p => p.collection === coll.title);

            return (
              <div key={coll.id} className="collection-deep-card">
                
                <div className="coll-narrative-split">
                  <div className="coll-img-large image-zoom-container">
                    <img src={coll.image} alt={coll.title} />
                    <span className="coll-num-badge">0{idx + 1}</span>
                  </div>

                  <div className="coll-text-box">
                    <span className="section-label">{coll.piecesCount}</span>
                    <h2 className="coll-name font-serif">{coll.title}</h2>
                    <h3 className="coll-sub">{coll.subtitle}</h3>
                    <p className="coll-desc">{coll.description}</p>
                    
                    <div className="coll-highlight-pills">
                      <span>✓ Kiln-Seasoned Timbers</span>
                      <span>✓ Handcrafted Joinery</span>
                      <span>✓ 10-Year Warranty</span>
                    </div>

                    <button className="btn-primary mt-3" onClick={() => onNavigate('furniture')}>
                      Explore Collection Pieces <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                {/* Products in this Collection */}
                {collProducts.length > 0 && (
                  <div className="coll-pieces-row mt-4">
                    <h4 className="font-serif coll-pieces-heading">Signature Pieces in {coll.title}</h4>
                    <div className="products-catalog-grid mt-2">
                      {collProducts.map((p) => (
                        <div key={p.id} className="product-card">
                          <div className="product-image-container">
                            <img src={p.image} alt={p.name} />
                          </div>
                          <div className="product-meta">
                            <h4 className="font-serif product-name" onClick={() => onQuickViewProduct(p.id)}>{p.name}</h4>
                            <span className="current-price">{formatPrice(p.price)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .collections-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .collections-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }

        .collections-stack {
          display: flex;
          flex-direction: column;
          gap: 5rem;
        }

        .collection-deep-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 3rem;
          box-shadow: var(--shadow-subtle);
        }

        @media (max-width: 768px) {
          .collection-deep-card {
            padding: 1.5rem;
          }
        }

        .coll-narrative-split {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (max-width: 980px) {
          .coll-narrative-split {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .coll-img-large {
          height: 420px;
          border-radius: var(--radius-sm);
          position: relative;
          background: #EBE5DC;
        }

        .coll-num-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(22, 20, 18, 0.88);
          color: var(--accent-gold);
          font-family: var(--font-serif);
          font-size: 1.2rem;
          font-weight: 700;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-sm);
        }

        .coll-name {
          font-size: 2.2rem;
          margin-bottom: 0.35rem;
        }

        .coll-sub {
          font-size: 1.1rem;
          color: var(--accent-bronze);
          margin-bottom: 1rem;
        }

        .coll-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .coll-highlight-pills {
          display: flex;
          gap: 0.85rem;
          flex-wrap: wrap;
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        .coll-pieces-heading {
          font-size: 1.35rem;
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  );
}
