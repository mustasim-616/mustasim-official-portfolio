import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import './ChromaGrid.css';

export const ChromaGrid = ({
  items,
  className = '',
  radius = 300,
  columns = 3,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.6,
  ease = 'power3.out'
}) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  // YOUR PROJECTS DATA
  const demo = [
    {
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500',
      title: 'Personal Portfolio',
      subtitle: 'React • Node.js • Vite • GSAP',
      handle: 'Current',
      borderColor: '#8400FF', // Purple theme
      gradient: 'linear-gradient(145deg, #8400FF, #000)',
      url: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500',
      title: 'Sweet Delights',
      subtitle: 'HTML • CSS • JavaScript',
      handle: 'Bakery UI',
      borderColor: '#FF4E91', // Pink for sweets
      gradient: 'linear-gradient(210deg, #FF4E91, #000)',
      url: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500',
      title: 'Aura Jewelry',
      subtitle: 'Luxury Product Showcase',
      handle: 'Elegance',
      borderColor: '#F59E0B', // Gold
      gradient: 'linear-gradient(165deg, #F59E0B, #000)',
      url: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=500',
      title: 'SwiftCart Shop',
      subtitle: 'Product Selling System',
      handle: 'Sales',
      borderColor: '#06B6D4', // Cyan
      gradient: 'linear-gradient(195deg, #06B6D4, #000)',
      url: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=500',
      title: 'NetPulse Tracker',
      subtitle: 'WiFi Speed & Data Monitor',
      handle: 'Utility',
      borderColor: '#10B981', // Emerald Green
      gradient: 'linear-gradient(225deg, #10B981, #000)',
      url: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=500',
      title: 'Project Alpha',
      subtitle: 'Under Development',
      handle: 'Coming Soon',
      borderColor: '#333333', // Muted Grey
      gradient: 'linear-gradient(135deg, #333333, #000)',
      url: '#'
    }
  ];

  const data = items?.length ? items : demo;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, '--x', 'px');
    setY.current = gsap.quickSetter(el, '--y', 'px');
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true
    });
  };

  const handleMove = e => {
    if (!rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true
    });
  };

  const handleCardClick = url => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCardMove = e => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      style={{
        '--r': `${radius}px`,
        '--cols': columns,
        '--rows': rows
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {data.map((c, i) => (
        <article
          key={i}
          className="chroma-card"
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          style={{
            '--card-border': c.borderColor || 'transparent',
            '--card-gradient': c.gradient,
            cursor: c.url && c.url !== '#' ? 'pointer' : 'default'
          }}
        >
          <div className="chroma-img-wrapper">
            <img src={c.image} alt={c.title} loading="lazy" />
          </div>
          <footer className="chroma-info">
            <h3 className="name">{c.title}</h3>
            {c.handle && <span className="handle">{c.handle}</span>}
            <p className="role">{c.subtitle}</p>
          </footer>
        </article>
      ))}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;