import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const API = '/api';
const fmt = n => `KSh ${n.toLocaleString()}`;

export default function Cart() {
  const { items, removeItem, updateQty, clearCart, total } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!form.name || !form.email) { setError('Please fill in your name and email.'); return; }
    if (items.length === 0) { setError('Your cart is empty.'); return; }
    setSubmitting(true); setError('');

    try {
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map(i => ({ id:i.id, name:i.name, price:i.price, quantity:i.quantity, material:i.material })),
          type: 'inquiry'
        })
      });
      const data = await res.json();
      if (res.ok) {
        clearCart();
        setDone(true);
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please try WhatsApp instead.');
    }
    setSubmitting(false);
  };

  if (done) return (
    <div style={{minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'3rem var(--pad)',textAlign:'center'}}>
      <div style={{maxWidth:'480px'}}>
        <div style={{width:'60px',height:'60px',borderRadius:'50%',background:'var(--teal)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1.5rem',color:'var(--ivory)',fontSize:'1.3rem'}}>✓</div>
        <h1 style={{fontFamily:'var(--fd)',fontSize:'2.2rem',fontWeight:300,color:'var(--teal)',marginBottom:'1rem'}}>Inquiry Received</h1>
        <p style={{fontSize:'.82rem',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'2rem'}}>
          Thank you — we'll review your order and get back to you within 24 hours to confirm details, lead times, and delivery.
        </p>
        <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
          <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          <Link to="/" className="btn btn-outline">Back to Home</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-enter">
      {/* Header */}
      <div style={{background:'var(--teal)',padding:'3rem var(--pad) 2.5rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:'-1rem',bottom:'-1rem',fontFamily:'var(--fd)',fontSize:'clamp(5rem,18vw,10rem)',fontWeight:300,color:'rgba(237,229,211,.05)',lineHeight:1,userSelect:'none'}}>CART</div>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',position:'relative',zIndex:1}}>
          <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'rgba(237,229,211,.4)',marginBottom:'.6rem'}}>
            <Link to="/" style={{color:'var(--sand)',textDecoration:'none'}}>Home</Link> ›{' '}
            <Link to="/shop" style={{color:'var(--sand)',textDecoration:'none'}}>Shop</Link> › Cart
          </p>
          <h1 style={{fontFamily:'var(--fd)',fontSize:'clamp(2rem,5vw,3rem)',fontWeight:300,color:'var(--ivory)'}}>
            Your <em style={{color:'var(--sand)'}}>Cart</em>
          </h1>
        </div>
      </div>

      <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'3rem var(--pad) 5rem'}}>
        {items.length === 0 ? (
          <div style={{textAlign:'center',padding:'4rem 0'}}>
            <p style={{fontFamily:'var(--fd)',fontSize:'1.8rem',color:'var(--text-muted)',marginBottom:'1rem'}}>Your cart is empty.</p>
            <p style={{fontSize:'.8rem',color:'var(--text-muted)',marginBottom:'2rem'}}>Explore our collection and find something made for your space.</p>
            <Link to="/shop" className="btn btn-primary">Browse the Collection</Link>
          </div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'1fr 400px',gap:'4rem',alignItems:'start'}} className="cart-grid">

            {/* Items */}
            <div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem',paddingBottom:'1rem',borderBottom:'1px solid var(--border)'}}>
                <p style={{fontSize:'.65rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)'}}>{items.length} {items.length === 1 ? 'Item' : 'Items'}</p>
                <button onClick={clearCart} style={{background:'none',border:'none',fontSize:'.65rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--text-muted)',cursor:'pointer',textDecoration:'underline'}}>Clear All</button>
              </div>

              {items.map(item => (
                <div key={item.id} style={{display:'grid',gridTemplateColumns:'100px 1fr auto',gap:'1.5rem',paddingBottom:'2rem',marginBottom:'2rem',borderBottom:'1px solid var(--border)',alignItems:'start'}}>
                  {/* Image */}
                  <Link to={`/product/${item.slug}`}>
                    <div style={{aspectRatio:'3/4',background:'var(--cream)',position:'relative',overflow:'hidden'}}>
                      <div className="img-ph">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/></svg>
                      </div>
                    </div>
                  </Link>

                  {/* Info */}
                  <div>
                    <Link to={`/product/${item.slug}`} style={{textDecoration:'none'}}>
                      <p style={{fontFamily:'var(--fd)',fontSize:'1.15rem',fontWeight:400,color:'var(--teal)',marginBottom:'.2rem'}}>{item.name}</p>
                    </Link>
                    <p style={{fontSize:'.68rem',color:'var(--text-muted)',marginBottom:'1rem'}}>{item.material}</p>
                    <div style={{display:'flex',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
                      {/* Qty controls */}
                      <div style={{display:'flex',alignItems:'center',border:'1px solid var(--border)'}}>
                        <button onClick={() => updateQty(item.id, item.quantity-1)} style={{background:'none',border:'none',padding:'.4rem .8rem',cursor:'pointer',fontSize:'1rem',color:'var(--teal)',lineHeight:1}}>−</button>
                        <span style={{padding:'0 .8rem',fontSize:'.8rem',minWidth:'32px',textAlign:'center'}}>{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.quantity+1)} style={{background:'none',border:'none',padding:'.4rem .8rem',cursor:'pointer',fontSize:'1rem',color:'var(--teal)',lineHeight:1}}>+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} style={{background:'none',border:'none',fontSize:'.65rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--text-muted)',cursor:'pointer',textDecoration:'underline'}}>Remove</button>
                    </div>
                  </div>

                  {/* Price */}
                  <p style={{fontFamily:'var(--fd)',fontSize:'1.1rem',color:'var(--teal)',textAlign:'right',whiteSpace:'nowrap'}}>{fmt(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            {/* Order summary + form */}
            <div style={{position:'sticky',top:'84px'}}>
              {/* Summary */}
              <div style={{background:'var(--cream)',padding:'1.5rem',marginBottom:'1.5rem'}}>
                <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'1rem'}}>Order Summary</p>
                {items.map(item => (
                  <div key={item.id} style={{display:'flex',justifyContent:'space-between',fontSize:'.75rem',color:'var(--text-mid)',marginBottom:'.4rem'}}>
                    <span>{item.name} × {item.quantity}</span>
                    <span>{fmt(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div style={{height:'1px',background:'var(--border)',margin:'.8rem 0'}}/>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
                  <span style={{fontSize:'.65rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--text-muted)'}}>Total</span>
                  <span style={{fontFamily:'var(--fd)',fontSize:'1.4rem',color:'var(--teal)'}}>{fmt(total)}</span>
                </div>
                <p style={{fontSize:'.62rem',color:'var(--text-muted)',marginTop:'.5rem',lineHeight:1.5}}>Final price confirmed on inquiry. Delivery cost quoted separately.</p>
              </div>

              {/* Inquiry form */}
              <div style={{background:'var(--ivory)',border:'1px solid var(--border)',padding:'1.5rem'}}>
                <p style={{fontFamily:'var(--fd)',fontSize:'1.1rem',color:'var(--teal)',marginBottom:'.3rem'}}>Complete Your Inquiry</p>
                <p style={{fontSize:'.68rem',color:'var(--text-muted)',marginBottom:'1.2rem',lineHeight:1.6}}>We'll confirm your order details and lead time within 24 hours.</p>

                <div style={{display:'flex',flexDirection:'column',gap:'.8rem'}}>
                  <div className="field">
                    <label>Full Name *</label>
                    <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/>
                  </div>
                  <div className="field">
                    <label>Email Address *</label>
                    <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com"/>
                  </div>
                  <div className="field">
                    <label>Phone / WhatsApp</label>
                    <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+254 7XX XXX XXX"/>
                  </div>
                  <div className="field">
                    <label>Additional Notes</label>
                    <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Custom dimensions, delivery location, questions..." style={{minHeight:'80px'}}/>
                  </div>
                </div>

                {error && <p style={{fontSize:'.72rem',color:'#8B2E2E',marginTop:'.8rem'}}>{error}</p>}

                <button onClick={handleSubmit} disabled={submitting} className="btn btn-primary btn-full" style={{marginTop:'1rem',opacity:submitting?.65:1}}>
                  {submitting ? 'Sending...' : 'Submit Inquiry'}
                </button>

                <div style={{display:'flex',alignItems:'center',gap:'.8rem',margin:'1rem 0',color:'var(--text-muted)',fontSize:'.62rem',letterSpacing:'.1em',textTransform:'uppercase'}}>
                  <div style={{flex:1,height:'1px',background:'var(--border)'}}/>or<div style={{flex:1,height:'1px',background:'var(--border)'}}/>
                </div>

                <a
                  href={`https://wa.me/254110563865?text=Hi%20Randere!%20I'd%20like%20to%20order:%0A${items.map(i=>`• ${i.name} (×${i.quantity}) - ${fmt(i.price*i.quantity)}`).join('%0A')}%0A%0ATotal:%20${fmt(total)}`}
                  target="_blank" rel="noreferrer"
                  style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'.5rem',width:'100%',padding:'.9rem',background:'#25D366',color:'white',fontFamily:'var(--fb)',fontSize:'.7rem',fontWeight:500,letterSpacing:'.1em',textTransform:'uppercase',textDecoration:'none',borderRadius:'2px',transition:'opacity .2s'}}
                  onMouseEnter={e=>e.currentTarget.style.opacity='.88'}
                  onMouseLeave={e=>e.currentTarget.style.opacity='1'}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                  Order via WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
