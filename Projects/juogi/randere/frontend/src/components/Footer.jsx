import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{background:'var(--teal)',color:'var(--cream)',padding:'4rem var(--pad) 2rem'}}>
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr 1fr',gap:'3rem',paddingBottom:'3rem',borderBottom:'1px solid rgba(237,229,211,.1)',marginBottom:'2rem'}} className="footer-grid">
          <div>
            <div style={{fontFamily:'var(--fd)',fontSize:'1.9rem',fontWeight:300,letterSpacing:'.2em',textTransform:'uppercase',marginBottom:'.6rem'}}>Randere</div>
            <p style={{fontSize:'.78rem',color:'rgba(237,229,211,.55)',lineHeight:1.8,maxWidth:'240px'}}>
              Handcrafted classic and unique wooden furniture. Each piece is made to order, built with intention, and designed to outlast every trend.
            </p>
          </div>
          <div>
            <h4 style={{fontSize:'.58rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sand)',marginBottom:'1rem'}}>Shop</h4>
            {[['All Pieces','/shop'],['Chairs','/shop?category=chairs'],['Tables','/shop?category=tables'],['Desks','/shop?category=desks'],['Storage','/shop?category=storage']].map(([label, to]) => (
              <Link key={to} to={to} style={{display:'block',fontSize:'.78rem',color:'rgba(237,229,211,.55)',marginBottom:'.4rem',textDecoration:'none',transition:'color .2s'}}
                onMouseEnter={e => e.target.style.color='var(--cream)'}
                onMouseLeave={e => e.target.style.color='rgba(237,229,211,.55)'}
              >{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{fontSize:'.58rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sand)',marginBottom:'1rem'}}>Info</h4>
            {[['Our Craft','/about'],['Custom Orders','/contact'],['Care Guide','/about'],['Contact','/contact']].map(([label, to]) => (
              <Link key={label} to={to} style={{display:'block',fontSize:'.78rem',color:'rgba(237,229,211,.55)',marginBottom:'.4rem',textDecoration:'none',transition:'color .2s'}}
                onMouseEnter={e => e.target.style.color='var(--cream)'}
                onMouseLeave={e => e.target.style.color='rgba(237,229,211,.55)'}
              >{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{fontSize:'.58rem',letterSpacing:'.25em',textTransform:'uppercase',color:'var(--sand)',marginBottom:'1rem'}}>Contact</h4>
            <a href="https://wa.me/254110563865" target="_blank" rel="noreferrer"
              style={{display:'block',fontSize:'.78rem',color:'rgba(237,229,211,.55)',marginBottom:'.4rem',textDecoration:'none'}}
              onMouseEnter={e => e.target.style.color='var(--cream)'}
              onMouseLeave={e => e.target.style.color='rgba(237,229,211,.55)'}
            >WhatsApp</a>
            <a href="mailto:jerryrowlins24@gmail.com"
              style={{display:'block',fontSize:'.78rem',color:'rgba(237,229,211,.55)',marginBottom:'.4rem',textDecoration:'none'}}
              onMouseEnter={e => e.target.style.color='var(--cream)'}
              onMouseLeave={e => e.target.style.color='rgba(237,229,211,.55)'}
            >Email Us</a>
            <p style={{fontSize:'.72rem',color:'rgba(237,229,211,.35)',marginTop:'1rem',lineHeight:1.6}}>Made to Order<br/>Kenya</p>
          </div>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'.5rem',fontSize:'.62rem',color:'rgba(237,229,211,.3)'}}>
          <span>© {new Date().getFullYear()} Randere Furniture. All rights reserved.</span>
          <span>Crafted with care.</span>
        </div>
      </div>
    </footer>
  );
}
