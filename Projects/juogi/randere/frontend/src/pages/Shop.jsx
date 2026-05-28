import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const API = '/api';
const CATS = ['all','chairs','tables','desks','storage','seating','sets'];
const SORTS = [['newest','Newest'],['price_asc','Price: Low → High'],['price_desc','Price: High → Low']];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sideOpen, setSideOpen] = useState(false);

  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'newest';
  const featured = searchParams.get('featured') || '';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (sort) params.set('sort', sort);
    if (featured) params.set('featured', featured);
    if (search) params.set('search', search);

    fetch(`${API}/products?${params}`)
      .then(r => r.json())
      .then(d => { setProducts(d.products || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category, sort, featured, search]);

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val === 'all' || !val) p.delete(key); else p.set(key, val);
    setSearchParams(p);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }}), {threshold:.08});
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [products]);

  const FilterSidebar = () => (
    <aside style={{width:'220px',flexShrink:0}}>
      {/* Category */}
      <div style={{marginBottom:'2rem'}}>
        <p style={{fontSize:'.6rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'.8rem'}}>Category</p>
        {CATS.map(cat => (
          <button key={cat} onClick={() => setParam('category', cat)} style={{
            display:'block',width:'100%',textAlign:'left',
            background:'none',border:'none',cursor:'pointer',
            fontFamily:'var(--fb)',fontSize:'.78rem',
            color: (category === cat || (cat === 'all' && !searchParams.get('category'))) ? 'var(--teal)' : 'var(--text-muted)',
            fontWeight: (category === cat || (cat === 'all' && !searchParams.get('category'))) ? 500 : 300,
            padding:'.4rem 0',borderBottom:'1px solid var(--border)',
            textTransform:'capitalize',transition:'color .2s'
          }}>{cat === 'all' ? 'All Pieces' : cat.charAt(0).toUpperCase() + cat.slice(1)}</button>
        ))}
      </div>

      {/* Sort */}
      <div style={{marginBottom:'2rem'}}>
        <p style={{fontSize:'.6rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'.8rem'}}>Sort By</p>
        {SORTS.map(([val, label]) => (
          <button key={val} onClick={() => setParam('sort', val)} style={{
            display:'block',width:'100%',textAlign:'left',
            background:'none',border:'none',cursor:'pointer',
            fontFamily:'var(--fb)',fontSize:'.75rem',
            color: sort === val ? 'var(--teal)' : 'var(--text-muted)',
            fontWeight: sort === val ? 500 : 300,
            padding:'.35rem 0',transition:'color .2s'
          }}>{label}</button>
        ))}
      </div>
    </aside>
  );

  return (
    <div className="page-enter">
      {/* Page header */}
      <div style={{background:'var(--teal)',padding:'3rem var(--pad) 2.5rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:'-1rem',bottom:'-1rem',fontFamily:'var(--fd)',fontSize:'clamp(5rem,18vw,10rem)',fontWeight:300,color:'rgba(237,229,211,.05)',lineHeight:1,userSelect:'none',letterSpacing:'.05em'}}>SHOP</div>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',position:'relative',zIndex:1}}>
          <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'rgba(237,229,211,.4)',marginBottom:'.6rem'}}>
            <a href="/" style={{color:'var(--sand)',textDecoration:'none'}}>Home</a> › Shop
          </p>
          <h1 style={{fontFamily:'var(--fd)',fontSize:'clamp(2.2rem,6vw,3.5rem)',fontWeight:300,color:'var(--ivory)',lineHeight:1.05,marginBottom:'.5rem'}}>
            The <em style={{color:'var(--sand)'}}>Collection</em>
          </h1>
          <p style={{fontSize:'.8rem',color:'rgba(237,229,211,.6)',maxWidth:'400px'}}>
            All pieces are made to order in solid wood. Lead times are shown per product.
          </p>
        </div>
      </div>

      <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'2rem var(--pad) 5rem'}}>
        {/* Search + mobile filter toggle */}
        <div style={{display:'flex',gap:'1rem',marginBottom:'2rem',alignItems:'center',flexWrap:'wrap'}}>
          <div style={{flex:1,minWidth:'200px',position:'relative'}}>
            <svg style={{position:'absolute',left:'.9rem',top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1.6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              type="text" placeholder="Search pieces..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{width:'100%',padding:'.8rem .8rem .8rem 2.5rem',background:'var(--cream)',border:'1px solid var(--border)',fontFamily:'var(--fb)',fontSize:'.8rem',color:'var(--text)',outline:'none',borderRadius:'2px'}}
            />
          </div>
          <button onClick={() => setSideOpen(!sideOpen)} style={{
            display:'flex',alignItems:'center',gap:'.5rem',
            background:'none',border:'1px solid var(--border)',
            padding:'.7rem 1.2rem',fontFamily:'var(--fb)',
            fontSize:'.68rem',letterSpacing:'.1em',textTransform:'uppercase',
            color:'var(--teal)',cursor:'pointer',borderRadius:'2px'
          }} className="mobile-only">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="9" y1="18" x2="3" y2="18"/></svg>
            Filter
          </button>
          <p style={{fontSize:'.7rem',color:'var(--text-muted)',whiteSpace:'nowrap'}}>
            {loading ? '...' : `${products.length} piece${products.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div style={{display:'flex',gap:'3rem',alignItems:'flex-start'}}>
          {/* Sidebar desktop */}
          <div className="desktop-only" style={{width:'200px',flexShrink:0,position:'sticky',top:'84px'}}>
            <FilterSidebar/>
          </div>

          {/* Mobile sidebar overlay */}
          {sideOpen && (
            <>
              <div onClick={() => setSideOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.4)',zIndex:200}}/>
              <div style={{position:'fixed',left:0,top:0,bottom:0,width:'280px',background:'var(--ivory)',zIndex:201,padding:'1.5rem',overflowY:'auto',boxShadow:'4px 0 20px rgba(0,0,0,.1)'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
                  <span style={{fontFamily:'var(--fd)',fontSize:'1.2rem',color:'var(--teal)'}}>Filter</span>
                  <button onClick={() => setSideOpen(false)} style={{background:'none',border:'none',fontSize:'1.1rem',color:'var(--text-muted)',cursor:'pointer'}}>✕</button>
                </div>
                <FilterSidebar/>
              </div>
            </>
          )}

          {/* Grid */}
          <div style={{flex:1}}>
            {loading ? (
              <div className="spinner"/>
            ) : products.length === 0 ? (
              <div style={{textAlign:'center',padding:'4rem 0'}}>
                <p style={{fontFamily:'var(--fd)',fontSize:'1.5rem',color:'var(--text-muted)',marginBottom:'1rem'}}>No pieces found.</p>
                <p style={{fontSize:'.78rem',color:'var(--text-muted)'}}>Try a different category or search term.</p>
              </div>
            ) : (
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:'1.5rem'}}>
                {products.map(p => <ProductCard key={p.id} product={p} className="reveal"/>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
