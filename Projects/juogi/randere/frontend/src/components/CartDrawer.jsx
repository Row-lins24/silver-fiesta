import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const fmt = (n) => `KSh ${n.toLocaleString()}`;

export default function CartDrawer() {
  const { items, drawerOpen, closeDrawer, removeItem, updateQty, total, count } = useCart();

  return (
    <>
      {drawerOpen && <div onClick={closeDrawer} style={{position:'fixed',inset:0,background:'rgba(20,33,36,.45)',zIndex:200,transition:'opacity .3s'}}/>}
      <div style={{
        position:'fixed',top:0,right:0,bottom:0,
        width:'min(420px,100vw)',background:'var(--ivory)',
        zIndex:201,transform: drawerOpen ? 'translateX(0)' : 'translateX(100%)',
        transition:'transform .4s var(--ease)',
        display:'flex',flexDirection:'column',
        boxShadow: drawerOpen ? '-8px 0 40px rgba(0,0,0,0.12)' : 'none'
      }}>
        {/* Head */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'1.3rem 1.5rem',borderBottom:'1px solid var(--border)'}}>
          <div>
            <p style={{fontFamily:'var(--fd)',fontSize:'1.3rem',fontWeight:400,color:'var(--teal)'}}>Your Cart</p>
            <p style={{fontSize:'.62rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--sage)',marginTop:'.1rem'}}>
              {count} {count === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button onClick={closeDrawer} style={{background:'none',border:'none',fontSize:'1.2rem',color:'var(--text-muted)',cursor:'pointer',padding:'4px'}}>✕</button>
        </div>

        {/* Items */}
        <div style={{flex:1,overflowY:'auto',padding:'1rem 1.5rem'}}>
          {items.length === 0 ? (
            <div style={{textAlign:'center',paddingTop:'4rem'}}>
              <p style={{fontFamily:'var(--fd)',fontSize:'1.3rem',color:'var(--text-muted)',marginBottom:'1rem'}}>Your cart is empty.</p>
              <p style={{fontSize:'.78rem',color:'var(--text-muted)',marginBottom:'2rem'}}>Explore our collection and find something made for your space.</p>
              <Link to="/shop" onClick={closeDrawer} style={{
                display:'inline-block',padding:'.8rem 1.8rem',
                background:'var(--teal)',color:'var(--ivory)',
                fontSize:'.68rem',letterSpacing:'.15em',textTransform:'uppercase',
                textDecoration:'none',borderRadius:'2px'
              }}>Browse Shop</Link>
            </div>
          ) : (
            <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
              {items.map(item => (
                <div key={item.id} style={{display:'flex',gap:'1rem',paddingBottom:'1.2rem',borderBottom:'1px solid var(--border)'}}>
                  {/* Image */}
                  <div style={{width:'80px',height:'90px',background:'var(--cream)',flexShrink:0,position:'relative',overflow:'hidden'}}>
                    {item.image ? (
                      <img src={item.image} alt={item.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                    ) : (
                      <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'var(--cream)'}}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>
                      </div>
                    )}
                  </div>
                  {/* Info */}
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontFamily:'var(--fd)',fontSize:'1rem',fontWeight:400,color:'var(--teal)',marginBottom:'.2rem',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{item.name}</p>
                    <p style={{fontSize:'.65rem',color:'var(--text-muted)',marginBottom:'.5rem'}}>{item.material}</p>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                      {/* Qty */}
                      <div style={{display:'flex',alignItems:'center',gap:'.5rem',border:'1px solid var(--border)',padding:'.2rem .5rem'}}>
                        <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{background:'none',border:'none',color:'var(--teal)',cursor:'pointer',fontSize:'.9rem',lineHeight:1,padding:'0 .2rem'}}>−</button>
                        <span style={{fontSize:'.78rem',minWidth:'16px',textAlign:'center'}}>{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{background:'none',border:'none',color:'var(--teal)',cursor:'pointer',fontSize:'.9rem',lineHeight:1,padding:'0 .2rem'}}>+</button>
                      </div>
                      <span style={{fontFamily:'var(--fd)',fontSize:'1rem',color:'var(--teal)'}}>{fmt(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} style={{background:'none',border:'none',color:'var(--text-muted)',cursor:'pointer',alignSelf:'flex-start',padding:'2px',fontSize:'.85rem'}}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{padding:'1.3rem 1.5rem',borderTop:'1px solid var(--border)'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:'1.2rem'}}>
              <span style={{fontSize:'.75rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--text-muted)'}}>Subtotal</span>
              <span style={{fontFamily:'var(--fd)',fontSize:'1.3rem',color:'var(--teal)'}}>{fmt(total)}</span>
            </div>
            <p style={{fontSize:'.65rem',color:'var(--text-muted)',marginBottom:'1rem',lineHeight:1.6}}>All pieces are made to order. Lead times indicated per product. Final pricing confirmed on inquiry.</p>
            <Link to="/cart" onClick={closeDrawer} style={{
              display:'block',width:'100%',padding:'1rem',
              background:'var(--teal)',color:'var(--ivory)',
              fontFamily:'var(--fb)',fontSize:'.72rem',fontWeight:500,letterSpacing:'.12em',
              textTransform:'uppercase',textAlign:'center',textDecoration:'none',
              borderRadius:'2px',marginBottom:'.6rem'
            }}>Proceed to Inquiry</Link>
            <button onClick={closeDrawer} style={{
              display:'block',width:'100%',padding:'.75rem',
              background:'transparent',color:'var(--teal)',
              fontFamily:'var(--fb)',fontSize:'.68rem',letterSpacing:'.1em',
              textTransform:'uppercase',border:'1.5px solid rgba(31,64,69,.2)',
              borderRadius:'2px',cursor:'pointer'
            }}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  );
}
