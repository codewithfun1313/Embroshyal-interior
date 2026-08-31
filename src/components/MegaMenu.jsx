import React from 'react';
import { ArrowRight, Sparkles, Compass, Layers, Palette } from 'lucide-react';

export default function MegaMenu({ activeKey, onClose, onNavigate }) {
  const furnitureMenu = {
    columns: [
      {
        title: 'Living Room',
        items: ['Sofas', 'Sofa Sets', 'Recliners', 'Lounge Chairs', 'Coffee Tables', 'Side Tables', 'TV Units', 'Cabinets']
      },
      {
        title: 'Bedroom',
        items: ['Beds', 'Bedside Tables', 'Dressers', 'Chests', 'Bedroom Storage', 'Mattresses']
      },
      {
        title: 'Dining',
        items: ['Dining Tables', 'Dining Chairs', 'Dining Sets', 'Bar Furniture', 'Crockery Units']
      },
      {
        title: 'Home Office',
        items: ['Study Tables', 'Office Chairs', 'Desks', 'Bookshelves', 'Storage']
      },
      {
        title: 'Outdoor & Storage',
        items: ['Outdoor Seating', 'Balcony Furniture', 'Wardrobes', 'Shoe Racks', 'Kids Beds']
      }
    ],
    featured: {
      tag: 'Featured Highlight',
      title: 'The Solis Curved Collection',
      desc: 'Organic continuous contours wrapped in Italian textured bouclé.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      actionText: 'Explore Collection'
    }
  };

  const interiorsMenu = {
    columns: [
      {
        title: 'Turnkey Services',
        items: ['Complete Home Interiors', 'Modular Kitchens', 'Wardrobes & Walk-ins', 'Living Room Interiors', 'Master Bedroom Suites', 'Home Office Setups']
      },
      {
        title: 'Modular Kitchens',
        items: ['Island Kitchens', 'L-Shaped Kitchens', 'Parallel Kitchens', 'Straight Kitchens', 'U-Shaped Kitchens', 'Pantry Units']
      },
      {
        title: 'Wardrobes & Storage',
        items: ['Sliding Glass Wardrobes', 'Hinged Lacquered Closets', 'Walk-in Wardrobes', 'Dressing Units', 'Shoe Galleries']
      }
    ],
    featured: {
      tag: 'Design Studio',
      title: 'Free 3D Home Consultation',
      desc: 'Collaborate with senior interior architects to visualize your dream space.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
      actionText: 'Book 3D Design Session'
    }
  };

  const renderContent = () => {
    switch (activeKey) {
      case 'furniture':
        return (
          <div className="mega-menu-grid">
            <div className="mega-menu-columns">
              {furnitureMenu.columns.map((col, idx) => (
                <div key={idx} className="mega-col">
                  <h4 className="mega-col-title">{col.title}</h4>
                  <ul className="mega-col-list">
                    {col.items.map((item, i) => (
                      <li key={i}>
                        <button 
                          className="mega-item-btn" 
                          onClick={() => {
                            onClose();
                            onNavigate(`furniture?filter=${encodeURIComponent(item)}&room=${encodeURIComponent(col.title)}`);
                          }}
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mega-featured-card">
              <span className="section-label">{furnitureMenu.featured.tag}</span>
              <h3 className="mega-featured-title font-serif">{furnitureMenu.featured.title}</h3>
              <p className="mega-featured-desc">{furnitureMenu.featured.desc}</p>
              <div className="mega-featured-image image-zoom-container">
                <img src={furnitureMenu.featured.image} alt={furnitureMenu.featured.title} />
              </div>
              <button 
                className="btn-link mt-2" 
                onClick={() => onNavigate('new-arrivals')}
              >
                {furnitureMenu.featured.actionText} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );

      case 'interiors':
        return (
          <div className="mega-menu-grid">
            <div className="mega-menu-columns" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {interiorsMenu.columns.map((col, idx) => (
                <div key={idx} className="mega-col">
                  <h4 className="mega-col-title">{col.title}</h4>
                  <ul className="mega-col-list">
                    {col.items.map((item, i) => (
                      <li key={i}>
                        <button 
                          className="mega-item-btn" 
                          onClick={() => onNavigate('interiors')}
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mega-featured-card">
              <span className="section-label">{interiorsMenu.featured.tag}</span>
              <h3 className="mega-featured-title font-serif">{interiorsMenu.featured.title}</h3>
              <p className="mega-featured-desc">{interiorsMenu.featured.desc}</p>
              <div className="mega-featured-image image-zoom-container">
                <img src={interiorsMenu.featured.image} alt="Home Interiors" />
              </div>
              <button 
                className="btn-gold w-full mt-3" 
                onClick={() => onNavigate('consultation')}
              >
                {interiorsMenu.featured.actionText}
              </button>
            </div>
          </div>
        );

      case 'rooms':
        return (
          <div className="mega-rooms-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
            {[
              { id: 'living', name: 'Living Room', count: '15 Designs', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80' },
              { id: 'bedroom', name: 'Bedroom', count: '15 Designs', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80' },
              { id: 'dining', name: 'Dining Room', count: '15 Designs', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=400&q=80' },
              { id: 'office', name: 'Home Office', count: '15 Designs', img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80' },
              { id: 'kitchen', name: 'Modular Kitchen', count: 'Turnkey Suite', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80' },
              { id: 'kids', name: 'Kids Room', count: '15 Designs', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80' },
              { id: 'entryway', name: 'Entryway', count: '15 Designs', img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80' },
              { id: 'outdoor', name: 'Outdoor & Balcony', count: '15 Designs', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80' }
            ].map((room) => (
              <div 
                key={room.id} 
                className="mega-room-card" 
                onClick={() => {
                  onNavigate(`rooms-${room.id}`);
                }}
              >
                <div className="mega-room-img image-zoom-container">
                  <img src={room.img} alt={room.name} />
                </div>
                <div className="mega-room-meta">
                  <h4 className="font-serif">{room.name}</h4>
                  <span>{room.count}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'collections':
        return (
          <div className="mega-collections-grid">
            {[
              { title: 'The Contemporary Edit', subtitle: 'Clean lines. Warm textures. Modern living.', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80' },
              { title: 'The Heritage Edit', subtitle: 'Timeless forms inspired by enduring craftsmanship.', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80' },
              { title: 'The Minimal Edit', subtitle: 'Quiet design for uncluttered spaces.', img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=500&q=80' },
              { title: 'The Luxe Edit', subtitle: 'Calacatta marble and antiqued champagne brass.', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80' }
            ].map((coll, idx) => (
              <div key={idx} className="mega-collection-card" onClick={() => onNavigate('collections')}>
                <div className="image-zoom-container">
                  <img src={coll.img} alt={coll.title} />
                </div>
                <h4 className="font-serif mt-2">{coll.title}</h4>
                <p>{coll.subtitle}</p>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="mega-simple-bar">
            <p>Explore exclusive seasonal highlights, bespoke material libraries, and tailored interior solutions.</p>
            <button className="btn-primary" onClick={() => onNavigate(activeKey)}>View All</button>
          </div>
        );
    }
  };

  return (
    <div className="mega-menu-wrapper" onMouseLeave={onClose}>
      <div className="container mega-content-box">
        {renderContent()}
      </div>

      <style>{`
        .mega-menu-wrapper {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background-color: var(--bg-card);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border-top: 1px solid var(--border-light);
          border-bottom: 2px solid var(--accent-gold);
          z-index: 899;
          animation: fadeIn 0.25s ease;
        }

        .mega-content-box {
          padding: 2.2rem 2rem;
        }

        .mega-menu-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 2.5rem;
        }

        .mega-menu-columns {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.5rem;
        }

        .mega-col-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.4rem;
        }

        .mega-col-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .mega-item-btn {
          background: none;
          border: none;
          text-align: left;
          font-size: 0.85rem;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.15rem 0;
          transition: color var(--transition-fast), transform var(--transition-fast);
        }

        .mega-item-btn:hover {
          color: var(--accent-gold);
          transform: translateX(3px);
        }

        .mega-featured-card {
          background-color: var(--bg-secondary);
          padding: 1.5rem;
          border: 1px solid var(--border-medium);
          display: flex;
          flex-direction: column;
        }

        .mega-featured-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin: 0.25rem 0 0.5rem;
        }

        .mega-featured-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .mega-featured-image {
          width: 100%;
          height: 140px;
          border-radius: var(--radius-sm);
        }

        .mega-rooms-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .mega-room-card {
          cursor: pointer;
          border: 1px solid var(--border-light);
          background: var(--bg-primary);
          overflow: hidden;
          transition: transform var(--transition-medium);
        }

        .mega-room-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
        }

        .mega-room-img {
          height: 160px;
        }

        .mega-room-meta {
          padding: 0.85rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .mega-room-meta h4 {
          font-size: 1.1rem;
        }

        .mega-room-meta span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .mega-collections-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .mega-collection-card {
          cursor: pointer;
        }

        .mega-collection-card img {
          height: 160px;
          width: 100%;
          object-fit: cover;
        }

        .mega-collection-card h4 {
          font-size: 1.1rem;
        }

        .mega-collection-card p {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .mega-simple-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 0;
        }
      `}</style>
    </div>
  );
}
