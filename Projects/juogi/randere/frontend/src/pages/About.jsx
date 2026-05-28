import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }});
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

const WOODS = [
  { name:'Solid Oak', desc:'The backbone of the collection. Dense, durable, and develops a warm honey tone with age. Used in structural pieces that need to last.' },
  { name:'Solid Pine', desc:'Lighter and more affordable — perfect for pieces where weight matters. The grain is more pronounced and the character more rustic.' },
  { name:'Smoked Oak', desc:'Oak that has been treated with ammonia fumes to darken the tannins. The result is a richer, more dramatic wood that still shows full grain detail.' },
];

const PROCESS = [
  { n:'01', title:'Design Consultation', body:'Every custom order begins with a conversation — your space, your dimensions, your vision. We don\'t guess what you need.' },
  { n:'02', title:'Material Selection', body:'You choose the wood, the finish, and the fabric (where applicable). We provide samples if needed.' },
  { n:'03', title:'Handcrafted Build', body:'Your piece is built from raw material by a single craftsperson from start to finish. No assembly-line production.' },
  { n:'04', title:'Quality Check', body:'Before leaving the workshop, every joint is tested, every surface is inspected, and every measurement is confirmed against the order.' },
  { n:'05', title:'Delivery', body:'We deliver within Kenya. Lead times are confirmed at the time of order. Furniture arrives wrapped and protected.' },
];

export default function About() {
  useReveal();

  return (
    <div className="page-enter">
      {/* Hero */}
      <section style={{background:'var(--teal)',padding:'5rem var(--pad) 4rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:'-2rem',bottom:'-2rem',fontFamily:'var(--fd)',fontSize:'clamp(8rem,25vw,18rem)',fontWeight:300,color:'rgba(237,229,211,.04)',lineHeight:1,userSelect:'none',letterSpacing:'-.02em'}}>Craft</div>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',position:'relative',zIndex:1}}>
          <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'rgba(237,229,211,.4)',marginBottom:'1rem'}}>
            <Link to="/" style={{color:'var(--sand)',textDecoration:'none'}}>Home</Link> › Our Craft
          </p>
          <h1 className="reveal" style={{fontFamily:'var(--fd)',fontSize:'clamp(2.5rem,7vw,4.5rem)',fontWeight:300,color:'var(--ivory)',lineHeight:1.05,marginBottom:'1rem'}}>
            Made by hand.<br/><em style={{color:'var(--sand)'}}>Built to last.</em>
          </h1>
          <p className="reveal rd1" style={{fontSize:'.85rem',color:'rgba(248,244,239,.65)',maxWidth:'480px',lineHeight:1.85}}>
            Randere was built on the belief that furniture is one of the most honest investments you can make in your home. The right piece, made properly, lasts decades.
          </p>
        </div>
      </section>

      {/* Story */}
      <section style={{padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'5rem',alignItems:'center'}} className="story-grid">
          <div>
            <p className="eyebrow reveal" style={{marginBottom:'1rem'}}>The Story</p>
            <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'1.5rem'}}>Why <em>Randere</em> exists.</h2>
            <div style={{fontSize:'.85rem',color:'var(--text-mid)',lineHeight:1.95}}>
              <p className="reveal rd2" style={{marginBottom:'1.2rem'}}>
                Most furniture is designed to be replaced. Flat-pack, veneered, built from compressed wood that swells with moisture and chips with use. It looks good in a showroom and falls apart in a few years.
              </p>
              <p className="reveal rd2" style={{marginBottom:'1.2rem'}}>
                Randere was started to offer an alternative. <strong style={{color:'var(--teal)'}}>Solid wood, traditional joinery, made to order.</strong> Pieces that take a few weeks to arrive but reward you for years. Furniture that develops character instead of showing wear.
              </p>
              <p className="reveal rd3">
                Every piece in the collection is crafted individually. No two are exactly the same — natural wood grain variation means your piece is genuinely unique. That's not a marketing line. It's just how wood works.
              </p>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="reveal rd1" style={{aspectRatio:'4/5',background:'var(--cream)',position:'relative',overflow:'hidden'}}>
            <div className="img-ph">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>
              <small>images/about-workshop.jpg</small>
            </div>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section style={{background:'var(--cream)',padding:'4rem var(--pad)',textAlign:'center'}}>
        <div style={{maxWidth:'640px',margin:'0 auto'}}>
          <div style={{width:'2px',height:'50px',background:'var(--sand)',margin:'0 auto 2rem'}}/>
          <p className="reveal" style={{fontFamily:'var(--fd)',fontSize:'clamp(1.4rem,4vw,2.2rem)',fontWeight:300,fontStyle:'italic',color:'var(--teal)',lineHeight:1.4,marginBottom:'1rem'}}>
            "Good furniture should ask nothing of you except to be used. It should look better in ten years than it does on the day it arrives."
          </p>
          <p className="reveal rd1" style={{fontSize:'.62rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)'}}>Randere Design Philosophy</p>
        </div>
      </section>

      {/* Wood materials */}
      <section style={{padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
          <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>What We Work With</p>
          <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'3rem'}}>Our <em>Materials</em></h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'1.5rem'}}>
            {WOODS.map((w, i) => (
              <div key={w.name} className={`reveal rd${i+1}`} style={{padding:'2rem',background:'var(--cream)',borderLeft:'2px solid var(--sand)'}}>
                <h3 style={{fontFamily:'var(--fd)',fontSize:'1.3rem',fontWeight:400,color:'var(--teal)',marginBottom:'.6rem'}}>{w.name}</h3>
                <p style={{fontSize:'.78rem',color:'var(--text-muted)',lineHeight:1.8}}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{background:'var(--teal)',padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
          <p className="eyebrow reveal" style={{color:'var(--sand)',marginBottom:'.5rem'}}>How It Works</p>
          <h2 className="display-md reveal rd1" style={{color:'var(--ivory)',marginBottom:'3rem'}}>From order <em>to delivery.</em></h2>
          <div style={{display:'flex',flexDirection:'column',gap:0}}>
            {PROCESS.map((step, i) => (
              <div key={step.n} className={`reveal rd${i%3+1}`} style={{display:'flex',gap:'2rem',padding:'1.8rem 0',borderBottom:'1px solid rgba(237,229,211,.1)',alignItems:'flex-start'}}>
                <span style={{fontFamily:'var(--fd)',fontSize:'2.5rem',fontWeight:300,color:'rgba(237,229,211,.2)',flexShrink:0,lineHeight:1,minWidth:'60px'}}>{step.n}</span>
                <div>
                  <h3 style={{fontFamily:'var(--fd)',fontSize:'1.2rem',fontWeight:400,color:'var(--ivory)',marginBottom:'.4rem'}}>{step.title}</h3>
                  <p style={{fontSize:'.78rem',color:'rgba(237,229,211,.6)',lineHeight:1.8}}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care guide */}
      <section style={{padding:'5rem var(--pad)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'5rem',alignItems:'start'}} className="care-grid">
          <div>
            <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Ownership</p>
            <h2 className="display-md reveal rd1" style={{color:'var(--teal)',marginBottom:'2rem'}}>Caring for <em>solid wood.</em></h2>
            <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
              {[
                ['Oil annually','Apply a thin coat of food-grade mineral oil or specialist wood oil once a year to nourish the grain and maintain the finish.'],
                ['Wipe, don\'t soak','Clean spills immediately with a slightly damp cloth. Never submerge or saturate solid wood.'],
                ['Direct sunlight','Prolonged direct sunlight will bleach and dry the wood. A little is fine. A lot over years will change the colour.'],
                ['Humidity','Wood moves with humidity. Minor seasonal movement (small gaps, slight swelling) is normal and expected — it means the wood is alive.'],
              ].map(([title, body], i) => (
                <div key={title} className={`reveal rd${i%3+1}`} style={{paddingBottom:'1.2rem',borderBottom:'1px solid var(--border)'}}>
                  <h4 style={{fontFamily:'var(--fd)',fontSize:'1rem',fontWeight:400,color:'var(--teal)',marginBottom:'.3rem'}}>{title}</h4>
                  <p style={{fontSize:'.75rem',color:'var(--text-muted)',lineHeight:1.75}}>{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="reveal rd1" style={{aspectRatio:'4/5',background:'var(--cream)',position:'relative',overflow:'hidden',marginTop:'3rem'}}>
            <div className="img-ph">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7F9492" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>
              <small>images/about-detail.jpg</small>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{background:'var(--cream)',padding:'4rem var(--pad)',textAlign:'center'}}>
        <div style={{maxWidth:'480px',margin:'0 auto'}}>
          <h2 className="display-md reveal" style={{color:'var(--teal)',marginBottom:'1rem'}}>Ready to find your <em>piece?</em></h2>
          <p className="reveal rd1" style={{fontSize:'.82rem',color:'var(--text-muted)',lineHeight:1.8,marginBottom:'2rem'}}>Browse the full collection or get in touch to discuss a custom order.</p>
          <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}} className="reveal rd2">
            <Link to="/shop" className="btn btn-primary">Shop the Collection</Link>
            <Link to="/contact" className="btn btn-outline">Custom Order</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
