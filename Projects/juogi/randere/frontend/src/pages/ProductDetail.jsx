import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const API = '/api';
const fmt = n => `KSh ${n.toLocaleString()}`;

export default function ProductDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    setActiveImg(0);
    fetch(`${API}/products/${slug}`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [slug]);

  const handleAdd = () => {
    addItem({
      id: data.product.id,
      name: data.product.name,
      price: data.product.price,
      material: data.product.material,
      slug: data.product.slug,
      image: data.product.images?.[0] || null
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div style={{padding:'8rem var(--pad)',textAlign:'center'}}><div className="spinner"/></div>;
  if (!data?.product) return (
    <div style={{padding:'8rem var(--pad)',textAlign:'center'}}>
      <p style={{fontFamily:'var(--fd)',fontSize:'1.5rem',color:'var(--text-muted)',marginBottom:'1rem'}}>Product not found.</p>
      <Link to="/shop" className="btn btn-primary btn-sm">Back to Shop</Link>
    </div>
  );

  const { product, related } = data;
  const images = product.images?.length ? product.images : ['placeholder'];

  return (
    <div className="page-enter">
      {/* Breadcrumb */}
      <div style={{padding:'1rem var(--pad)',borderBottom:'1px solid var(--border)',background:'var(--cream)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',fontSize:'.62rem',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--text-muted)'}}>
          <Link to="/" style={{color:'var(--sage)',textDecoration:'none'}}>Home</Link>
          <span style={{margin:'0 .5rem'}}>›</span>
          <Link to="/shop" style={{color:'var(--sage)',textDecoration:'none'}}>Shop</Link>
          <span style={{margin:'0 .5rem'}}>›</span>
          <span style={{color:'var(--teal)'}}>{product.name}</span>
        </div>
      </div>

      {/* Main content */}
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'3rem var(--pad)'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'start'}} className="pd-grid">

          {/* Images */}
          <div>
            {/* Main image */}
            <div style={{aspectRatio:'4/5',background:'var(--cream)',position:'relative',overflow:'hidden',marginBottom:'.8rem'}}>
              {product.new && <span className="chip chip-sand" style={{position:'absolute',top:'1rem',left:'1rem',zIndex:2}}>New</span>}
              <div className="img-ph">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>
                <small>{images[activeImg]}</small>
              </div>
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div style={{display:'flex',gap:'.6rem'}}>
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} style={{
                    width:'72px',height:'85px',background:'var(--cream)',
                    border: activeImg === i ? '2px solid var(--teal)' : '2px solid transparent',
                    cursor:'pointer',padding:0,overflow:'hidden',transition:'border-color .2s'
                  }}>
                    <div className="img-ph" style={{position:'relative',width:'100%',height:'100%'}}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/></svg>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{position:'sticky',top:'84px'}}>
            <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'.5rem'}}>{product.category} · {product.room}</p>
            <h1 style={{fontFamily:'var(--fd)',fontSize:'clamp(2rem,4vw,2.8rem)',fontWeight:400,color:'var(--teal)',lineHeight:1.1,marginBottom:'.5rem'}}>{product.name}</h1>
            <p style={{fontFamily:'var(--fd)',fontSize:'1.8rem',color:'var(--sand-dark)',marginBottom:'1.5rem'}}>{fmt(product.price)}</p>

            {/* Details strip */}
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.8rem',marginBottom:'1.5rem',padding:'1.2rem',background:'var(--cream)'}}>
              {[
                ['Material', product.material],
                ['Finish', product.finish],
                ['Dimensions', `${product.dimensions.width}×${product.dimensions.depth}×${product.dimensions.height}${product.dimensions.unit}`],
                ['Lead Time', product.lead_time],
              ].map(([label, val]) => (
                <div key={label}>
                  <p style={{fontSize:'.55rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'.2rem'}}>{label}</p>
                  <p style={{fontSize:'.8rem',color:'var(--text)',fontWeight:400}}>{val}</p>
                </div>
              ))}
            </div>

            <p style={{fontSize:'.82rem',color:'var(--text-mid)',lineHeight:1.9,marginBottom:'2rem'}}>{product.description}</p>

            {/* Features */}
            <ul style={{marginBottom:'2rem',display:'flex',flexDirection:'column',gap:'.4rem'}}>
              {product.features.map((f, i) => (
                <li key={i} style={{display:'flex',alignItems:'flex-start',gap:'.7rem',fontSize:'.78rem',color:'var(--text-mid)'}}>
                  <span style={{width:'5px',height:'5px',borderRadius:'50%',background:'var(--sand)',flexShrink:0,marginTop:'.55rem'}}/>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div style={{display:'flex',flexDirection:'column',gap:'.75rem'}}>
              <button onClick={handleAdd} className="btn btn-primary btn-full" style={{fontSize:'.78rem'}}>
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <a
                href={`https://wa.me/254110563865?text=Hi%20Randere!%20I'm%20interested%20in%20the%20*${encodeURIComponent(product.name)}*%20(${fmt(product.price)}).%20Can%20you%20confirm%20availability%20and%20lead%20time?`}
                target="_blank" rel="noreferrer"
                className="btn btn-full"
                style={{
                  display:'flex',alignItems:'center',justifyContent:'center',gap:'.5rem',
                  padding:'1rem',background:'#25D366',color:'white',
                  fontFamily:'var(--fb)',fontSize:'.72rem',fontWeight:500,
                  letterSpacing:'.1em',textTransform:'uppercase',
                  textDecoration:'none',borderRadius:'2px',transition:'opacity .2s'
                }}
                onMouseEnter={e => e.currentTarget.style.opacity='.88'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                Inquire on WhatsApp
              </a>
            </div>

            <p style={{fontSize:'.65rem',color:'var(--text-muted)',marginTop:'1rem',lineHeight:1.6}}>
              All pieces are made to order. Lead time: <strong style={{color:'var(--teal)'}}>{product.lead_time}</strong>. We'll confirm your order and timeline within 24 hours of inquiry.
            </p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related?.length > 0 && (
        <div style={{background:'var(--cream)',padding:'4rem var(--pad)'}}>
          <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
            <p style={{fontSize:'.6rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'.5rem'}}>You May Also Like</p>
            <h2 style={{fontFamily:'var(--fd)',fontSize:'1.8rem',fontWeight:400,color:'var(--teal)',marginBottom:'2rem'}}>Related <em>Pieces</em></h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:'1.5rem'}}>
              {related.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
