import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const API = '/api';

const CATEGORIES = [
  { key:'chairs', label:'Chairs', desc:'Lounge, dining, accent' },
  { key:'tables', label:'Tables', desc:'Dining, coffee, side' },
  { key:'desks', label:'Desks', desc:'Writing, study' },
  { key:'storage', label:'Storage', desc:'Shelving, sideboards' },
];

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }});
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  useReveal();

  useEffect(() => {
    Promise.all([
      fetch(`${API}/products?featured=true`).then(r => r.json()),
      fetch(`${API}/products?new=true`).then(r => r.json())
    ]).then(([f, n]) => {
      setFeatured(f.products.slice(0, 4));
      setNewArrivals(n.products.slice(0, 3));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">

      {/* HERO */}
      <section style={{minHeight:'92vh',background:'var(--teal)',display:'flex',alignItems:'flex-end',position:'relative',overflow:'hidden',padding:'0 var(--pad)'}}>
        <div style={{position:'absolute',inset:0,opacity:.04,backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,pointerEvents:'none',zIndex:1}}/>
        <div style={{position:'absolute',right:'-2rem',top:'50%',transform:'translateY(-50%)',fontFamily:'var(--fd)',fontSize:'clamp(16rem,40vw,32rem)',fontWeight:300,color:'rgba(237,229,211,.04)',lineHeight:1,userSelect:'none',pointerEvents:'none',letterSpacing:'-.02em',zIndex:1}}>R</div>
        <div style={{position:'absolute',top:'2rem',left:'2rem',width:'60px',height:'60px',borderTop:'1px solid rgba(208,174,138,.35)',borderLeft:'1px solid rgba(208,174,138,.35)',zIndex:2}}/>
        <div style={{position:'absolute',top:'2rem',right:'2rem',width:'60px',height:'60px',borderTop:'1px solid rgba(208,174,138,.35)',borderRight:'1px solid rgba(208,174,138,.35)',zIndex:2}}/>

        <div style={{position:'relative',zIndex:3,maxWidth:'700px',paddingBottom:'6rem'}}>
          <p style={{fontSize:'.62rem',letterSpacing:'.35em',textTransform:'uppercase',color:'var(--sand)',marginBottom:'1.5rem',animation:'fadeUp .7s ease .2s both'}}>
            Handcrafted · Made to Order · Kenya
          </p>
          <h1 style={{fontFamily:'var(--fd)',fontWeight:300,lineHeight:.92,fontSize:'clamp(4rem,10vw,8.5rem)',letterSpacing:'-.02em',color:'var(--ivory)',marginBottom:'2rem',animation:'fadeUp .9s ease .4s both'}}>
            Furniture<br/><em style={{color:'var(--sand)'}}>worth</em><br/>keeping.
          </h1>
          <p style={{fontSize:'.85rem',color:'rgba(248,244,239,.65)',lineHeight:1.8,maxWidth:'420px',marginBottom:'3rem',animation:'fadeUp .9s ease .6s both'}}>
            Classic wooden pieces with unique character. Each made to order, built by hand, designed to outlast every trend.
          </p>
          <div style={{display:'flex',gap:'1rem',flexWrap:'wrap',animation:'fadeUp .9s ease .8s both'}}>
            <Link to="/shop" className="btn btn-sand">Explore the Collection</Link>
            <Link to="/about" className="btn btn-ghost">Our Craft</Link>
          </div>
        </div>

        <div style={{position:'absolute',bottom:'2.5rem',right:'2.5rem',zIndex:3,display:'flex',flexDirection:'column',alignItems:'center',gap:'.5rem',animation:'fadeIn 1s ease 1.4s both'}}>
          <div style={{width:'1px',height:'50px',background:'linear-gradient(to bottom,rgba(208,174,138,.7),transparent)'}}/>
          <span style={{fontSize:'.55rem',letterSpacing:'.2em',textTransform:'uppercase',color:'rgba(237,229,211,.4)',writingMode:'vertical-rl'}}>Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{background:'var(--cream)',padding:'.8rem 0',overflow:'hidden',whiteSpace:'nowrap',borderBottom:'1px solid var(--border)'}}>
        <div style={{display:'inline-block',animation:'marqueeScroll 28s linear infinite'}}>
          {[...Array(2)].map((_,rep) =>
            ['Solid Oak','Handcrafted','Made to Order','Scandinavian Craft','Natural Wood','Built to Last','Classic Design','Unique Pieces'].map((t,i) => (
              <span key={`${rep}-${i}`} style={{fontFamily:'var(--fd)',fontSize:'.88rem',fontWeight:300,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--teal)',padding:'0 2.5rem'}}>
                {t}
              </span>
            ))
          )}
        </div>
      </div>

      {/* CATEGORIES */}
      <section style={{padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:'3rem',flexWrap:'wrap',gap:'1rem'}}>
            <div>
              <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Browse by Room</p>
              <h2 className="display-md reveal rd1" style={{color:'var(--teal)'}}>Shop by <em>Category</em></h2>
            </div>
            <Link to="/shop" className="reveal rd2" style={{fontSize:'.65rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--teal)',borderBottom:'1px solid var(--sand)',paddingBottom:'2px',textDecoration:'none'}}>View All →</Link>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'1rem'}}>
            {CATEGORIES.map((cat, i) => (
              <Link key={cat.key} to={`/shop?category=${cat.key}`}
                className={`reveal rd${i+1}`}
                style={{display:'block',textDecoration:'none',background:'var(--cream)',padding:'2rem 1.5rem',borderTop:'2px solid var(--sand)',transition:'transform .3s var(--ease),background .3s'}}
                onMouseEnter={e => { e.currentTarget.style.background='#ddd0b8'; e.currentTarget.style.transform='translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='var(--cream)'; e.currentTarget.style.transform='translateY(0)'; }}
              >
                <p style={{fontFamily:'var(--fd)',fontSize:'1.5rem',fontWeight:400,color:'var(--teal)',marginBottom:'.3rem'}}>{cat.label}</p>
                <p style={{fontSize:'.68rem',color:'var(--text-muted)',letterSpacing:'.06em'}}>{cat.desc}</p>
                <p style={{marginTop:'1rem',fontSize:'.62rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--sand-dark)'}}>Explore →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{background:'var(--ivory-warm)',padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:'3rem',flexWrap:'wrap',gap:'1rem'}}>
            <div>
              <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Hand Selected</p>
              <h2 className="display-md reveal rd1" style={{color:'var(--teal)'}}>Featured <em>Pieces</em></h2>
            </div>
            <Link to="/shop" className="reveal rd2" style={{fontSize:'.65rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--teal)',borderBottom:'1px solid var(--sand)',paddingBottom:'2px',textDecoration:'none'}}>View All →</Link>
          </div>
          {loading ? <div className="spinner"/> : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:'1.5rem'}}>
              {featured.map((p,i) => <ProductCard key={p.id} product={p}/>)}
            </div>
          )}
        </div>
      </section>

      {/* BRAND STORY BAND */}
      <section style={{background:'var(--teal)',padding:'6rem var(--pad)',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:'-3rem',top:'50%',transform:'translateY(-50%)',fontFamily:'var(--fd)',fontSize:'clamp(12rem,30vw,22rem)',fontWeight:300,color:'rgba(237,229,211,.04)',lineHeight:1,userSelect:'none',letterSpacing:'-.02em',pointerEvents:'none'}}>Craft</div>
        <div style={{maxWidth:'600px',margin:'0 auto',textAlign:'center',position:'relative',zIndex:1}}>
          <p className="eyebrow reveal" style={{color:'var(--sand)',marginBottom:'1rem'}}>The Randere Philosophy</p>
          <h2 className="display-lg reveal rd1" style={{color:'var(--ivory)',marginBottom:'1.5rem',fontWeight:300}}>
            Built to be <em>used.</em><br/>Made to be <em>kept.</em>
          </h2>
          <p className="reveal rd2" style={{fontSize:'.85rem',color:'rgba(248,244,239,.65)',lineHeight:1.9,marginBottom:'2.5rem'}}>
            We believe furniture should age honestly. Solid wood develops patina. Good joinery holds for decades. Every Randere piece is made to order — no shortcuts, no flat-pack, no compromise on material.
          </p>
          <Link to="/about" className="btn btn-ghost reveal rd3">Read Our Story</Link>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section style={{padding:'5rem var(--pad)'}}>
          <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
            <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Just In</p>
            <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'3rem'}}>New <em>Arrivals</em></h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'1.5rem'}}>
              {newArrivals.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          </div>
        </section>
      )}

      {/* PILLARS */}
      <section style={{background:'var(--cream)',padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
          <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Why Randere</p>
          <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'3rem'}}>What sets our <em>pieces apart.</em></h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'2rem'}}>
            {[
              {n:'01',title:'Solid Wood Only',body:'No MDF, no veneers. Every piece uses solid hardwood throughout — the only material that improves with age.'},
              {n:'02',title:'Made to Order',body:'Nothing sits in a warehouse. Your piece is built when you order it — arriving fresh, never stored or handled.'},
              {n:'03',title:'Traditional Joinery',body:'Where possible we use mortise and tenon, dovetail, and dowel. Techniques designed to outlast the furniture itself.'},
            ].map((item,i) => (
              <div key={item.n} className={`reveal rd${i+1}`} style={{paddingTop:'1.5rem',borderTop:'2px solid var(--sand)'}}>
                <p style={{fontFamily:'var(--fd)',fontSize:'2.5rem',fontWeight:300,color:'rgba(31,64,69,.12)',lineHeight:1,marginBottom:'1rem'}}>{item.n}</p>
                <h3 style={{fontFamily:'var(--fd)',fontSize:'1.2rem',fontWeight:400,color:'var(--teal)',marginBottom:'.6rem'}}>{item.title}</h3>
                <p style={{fontSize:'.78rem',color:'var(--text-muted)',lineHeight:1.8}}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:'5rem var(--pad)',textAlign:'center'}}>
        <div style={{maxWidth:'520px',margin:'0 auto'}}>
          <p className="eyebrow reveal" style={{marginBottom:'1rem'}}>Ready to Order?</p>
          <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'1rem'}}>Every piece is <em>unique to you.</em></h2>
          <p className="reveal rd2" style={{fontSize:'.82rem',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'2.5rem'}}>Browse the collection, add pieces to your cart, and submit your inquiry. We'll confirm details within 24 hours.</p>
          <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}} className="reveal rd3">
            <Link to="/shop" className="btn btn-primary">Shop Now</Link>
            <a href="https://wa.me/254110563865" target="_blank" rel="noreferrer" className="btn btn-outline">WhatsApp Us</a>
          </div>
        </div>
      </section>

    </div>
  );
}
