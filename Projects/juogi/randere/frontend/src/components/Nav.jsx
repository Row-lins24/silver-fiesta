import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, toggleDrawer } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const navBg = scrolled || !isHome
    ? 'rgba(248,244,239,0.97)' : 'transparent';
  const textColor = scrolled || !isHome ? 'var(--teal)' : 'var(--ivory)';
  const borderColor = scrolled || !isHome ? 'var(--border)' : 'transparent';

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{
          position:'fixed',inset:0,background:'rgba(20,33,36,.5)',
          zIndex:100,transition:'opacity .3s'
        }}/>
      )}

      {/* Mobile drawer */}
      <div style={{
        position:'fixed',top:0,left:0,width:'min(300px,85vw)',height:'100%',
        background:'var(--ivory)',zIndex:101,
        transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition:'transform .38s var(--ease)',
        display:'flex',flexDirection:'column',overflowY:'auto'
      }}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'1.2rem var(--pad)',borderBottom:'1px solid var(--border)'}}>
          <span style={{fontFamily:'var(--fd)',fontSize:'1.3rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--teal)'}}>Randere</span>
          <button onClick={() => setMobileOpen(false)} style={{background:'none',border:'none',fontSize:'1.2rem',color:'var(--text-muted)',cursor:'pointer'}}>✕</button>
        </div>
        <nav style={{padding:'1.5rem var(--pad)',display:'flex',flexDirection:'column',gap:0}}>
          {['/', '/shop', '/about', '/contact'].map((path, i) => (
            <NavLink key={path} to={path} style={({isActive}) => ({
              fontFamily:'var(--fd)',fontSize:'1.6rem',fontWeight:300,
              color: isActive ? 'var(--sand-dark)' : 'var(--teal)',
              letterSpacing:'.04em',padding:'.75rem 0',
              borderBottom:'1px solid var(--border)',
              transition:'color .2s,padding-left .2s',
              textDecoration:'none'
            })}>
              {['Home','Shop','Our Craft','Contact'][i]}
            </NavLink>
          ))}
        </nav>
        <div style={{marginTop:'auto',padding:'1.5rem var(--pad)',fontSize:'.7rem',color:'var(--text-muted)',letterSpacing:'.1em'}}>
          Handcrafted · Made to Order · Kenya
        </div>
      </div>

      {/* Main header */}
      <header style={{
        position:'fixed',top:0,left:0,right:0,zIndex:90,
        background:navBg,backdropFilter:'blur(12px)',
        borderBottom:`1px solid ${borderColor}`,
        transition:'background .4s var(--ease),border-color .4s'
      }}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'0 var(--pad)',height:'64px',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'1rem'}}>
          {/* Ham */}
          <button onClick={() => setMobileOpen(true)} aria-label="Menu" style={{
            background:'none',border:'none',display:'flex',flexDirection:'column',gap:'5px',padding:'4px',cursor:'pointer'
          }} className="nav-ham-btn">
            {[0,1,2].map(i => (
              <span key={i} style={{display:'block',width:'22px',height:'1.5px',background:textColor,transition:'background .4s'}}/>
            ))}
          </button>

          {/* Wordmark */}
          <Link to="/" style={{
            fontFamily:'var(--fd)',fontSize:'1.6rem',fontWeight:400,
            letterSpacing:'.22em',textTransform:'uppercase',
            color:textColor,display:'flex',alignItems:'center',gap:'.6rem',
            transition:'color .4s',textDecoration:'none'
          }}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect x="1" y="1" width="30" height="30" rx="2" stroke="currentColor" strokeWidth="0.8" opacity="0.5"/>
              <path d="M8 24L16 8L24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11 19H21" stroke="#D0AE8A" strokeWidth="1.4" strokeLinecap="round"/>
              <circle cx="16" cy="8" r="1.5" fill="#D0AE8A"/>
            </svg>
            Randere
          </Link>

          {/* Desktop links */}
          <nav style={{display:'flex',gap:'2rem',alignItems:'center'}} className="desktop-only">
            {['/shop','/about','/contact'].map((path, i) => (
              <NavLink key={path} to={path} style={({isActive}) => ({
                fontSize:'.72rem',fontWeight:400,letterSpacing:'.12em',
                textTransform:'uppercase',color:textColor,
                transition:'opacity .2s',opacity: isActive ? 1 : 0.75,
                borderBottom: isActive ? `1px solid var(--sand)` : '1px solid transparent',
                paddingBottom:'2px',textDecoration:'none'
              })}>
                {['Shop','Our Craft','Contact'][i]}
              </NavLink>
            ))}
          </nav>

          {/* Icons */}
          <div style={{display:'flex',alignItems:'center',gap:'.8rem'}}>
            <button onClick={toggleDrawer} style={{
              background:'none',border:'none',color:textColor,
              padding:'6px',display:'flex',alignItems:'center',
              position:'relative',cursor:'pointer',transition:'color .4s'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {count > 0 && (
                <span style={{
                  position:'absolute',top:'-2px',right:'-4px',
                  background:'var(--sand-dark)',color:'white',
                  fontSize:'.5rem',fontWeight:600,width:'16px',height:'16px',
                  borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'
                }}>{count}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer */}
      <div style={{height:'64px'}}/>
    </>
  );
}
