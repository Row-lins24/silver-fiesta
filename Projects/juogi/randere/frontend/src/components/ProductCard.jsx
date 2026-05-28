import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const fmt = (n) => `KSh ${n.toLocaleString()}`;

export default function ProductCard({ product, style }) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      material: product.material,
      slug: product.slug,
      image: product.images?.[0] || null
    });
  };

  return (
    <Link to={`/product/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display:'block',textDecoration:'none',color:'inherit',
        cursor:'pointer',...style
      }}>
      {/* Image */}
      <div style={{position:'relative',aspectRatio:'3/4',background:'var(--cream)',overflow:'hidden',marginBottom:'.9rem'}}>
        {product.images?.[0] ? (
          <img src={`/${product.images[0]}`} alt={product.name}
            style={{width:'100%',height:'100%',objectFit:'cover',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition:'transform .7s var(--ease)'}}/>
        ) : (
          <div className="img-ph">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>
            <small>{product.images?.[0] || 'product.jpg'}</small>
          </div>
        )}

        {/* Chips */}
        <div style={{position:'absolute',top:'.8rem',left:'.8rem',display:'flex',flexDirection:'column',gap:'.3rem'}}>
          {product.new && <span className="chip chip-sand">New</span>}
          {product.featured && !product.new && <span className="chip chip-teal">Featured</span>}
        </div>

        {/* Hover action */}
        <button onClick={handleAdd} style={{
          position:'absolute',bottom:0,left:0,right:0,
          background:'rgba(31,64,69,.93)',color:'var(--ivory)',
          fontFamily:'var(--fb)',fontSize:'.62rem',fontWeight:500,
          letterSpacing:'.15em',textTransform:'uppercase',
          padding:'.85rem',border:'none',cursor:'pointer',
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          transition:'transform .35s var(--ease)'
        }}>
          Add to Cart
        </button>
      </div>

      {/* Info */}
      <p style={{fontFamily:'var(--fd)',fontSize:'1.05rem',fontWeight:400,color:'var(--teal)',marginBottom:'.25rem'}}>{product.name}</p>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{fontSize:'.62rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--text-muted)'}}>{product.material}</span>
        <span style={{fontFamily:'var(--fd)',fontSize:'.95rem',color:'var(--sand-dark)'}}>{fmt(product.price)}</span>
      </div>
      <p style={{fontSize:'.62rem',color:'var(--sage)',marginTop:'.2rem',letterSpacing:'.06em'}}>Lead time: {product.lead_time}</p>
    </Link>
  );
}
