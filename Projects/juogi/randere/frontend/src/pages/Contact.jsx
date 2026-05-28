import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API = '/api';

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }});
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

export default function Contact() {
  useReveal();
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'general', message:'' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setError('Please fill in all required fields.'); return; }
    setSubmitting(true); setError('');

    // Fallback to mailto if backend fails
    try {
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone,
          items: [], message: `[${form.subject.toUpperCase()}] ${form.message}`,
          type: 'inquiry'
        })
      });
      if (res.ok) { setDone(true); }
      else { throw new Error(); }
    } catch {
      // Fallback
      const subject = encodeURIComponent(`Randere Inquiry: ${form.subject}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`);
      window.location.href = `mailto:jerryrowlins24@gmail.com?subject=${subject}&body=${body}`;
      setDone(true);
    }
    setSubmitting(false);
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <div style={{background:'var(--teal)',padding:'3.5rem var(--pad) 3rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:'-1rem',bottom:'-1rem',fontFamily:'var(--fd)',fontSize:'clamp(5rem,18vw,10rem)',fontWeight:300,color:'rgba(237,229,211,.05)',lineHeight:1,userSelect:'none'}}>CONTACT</div>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',position:'relative',zIndex:1}}>
          <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'rgba(237,229,211,.4)',marginBottom:'.8rem'}}>
            <Link to="/" style={{color:'var(--sand)',textDecoration:'none'}}>Home</Link> › Contact
          </p>
          <h1 className="reveal" style={{fontFamily:'var(--fd)',fontSize:'clamp(2.2rem,6vw,3.5rem)',fontWeight:300,color:'var(--ivory)',lineHeight:1.05,marginBottom:'.7rem'}}>
            Let's talk about <em style={{color:'var(--sand)'}}>your space.</em>
          </h1>
          <p className="reveal rd1" style={{fontSize:'.82rem',color:'rgba(248,244,239,.6)',maxWidth:'400px',lineHeight:1.8}}>
            Custom orders, product questions, delivery enquiries — we respond within 24 hours.
          </p>
        </div>
      </div>

      {/* Quick channels */}
      <div style={{background:'var(--cream)',borderBottom:'1px solid var(--border)'}}>
        <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'1.2rem var(--pad)',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1rem'}} className="quick-grid">
          {[
            { icon:'📱', label:'WhatsApp', value:'+254 110 563 865', href:'https://wa.me/254110563865' },
            { icon:'✉️', label:'Email', value:'jerryrowlins24@gmail.com', href:'mailto:jerryrowlins24@gmail.com' },
            { icon:'⏱', label:'Response Time', value:'Within 24 hours', href:null },
          ].map(item => (
            <div key={item.label} style={{display:'flex',flexDirection:'column',gap:'.2rem',padding:'0 1rem',borderRight:'1px solid var(--border)'}}>
              <span style={{fontSize:'.55rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)'}}>{item.label}</span>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer" style={{fontFamily:'var(--fd)',fontSize:'.95rem',color:'var(--teal)',textDecoration:'none',transition:'color .2s'}}
                  onMouseEnter={e=>e.target.style.color='var(--sand-dark)'}
                  onMouseLeave={e=>e.target.style.color='var(--teal)'}
                >{item.value}</a>
              ) : (
                <span style={{fontFamily:'var(--fd)',fontSize:'.95rem',color:'var(--teal)'}}>{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{maxWidth:'var(--max-w)',margin:'0 auto',padding:'4rem var(--pad) 5rem',display:'grid',gridTemplateColumns:'1fr 1.2fr',gap:'5rem',alignItems:'start'}} className="contact-grid">

        {/* Left info */}
        <div>
          <p className="eyebrow reveal" style={{marginBottom:'.5rem'}}>Custom Orders</p>
          <h2 className="display-sm reveal rd1" style={{color:'var(--teal)',marginBottom:'1.2rem'}}>Have something <em>specific in mind?</em></h2>
          <p className="reveal rd2" style={{fontSize:'.82rem',color:'var(--text-muted)',lineHeight:1.9,marginBottom:'2rem'}}>
            We build custom pieces — non-standard dimensions, specific wood species, custom upholstery, or entirely original designs. If you can describe it, we can usually build it.
          </p>

          {/* What to include */}
          <div className="reveal rd2" style={{background:'var(--cream)',padding:'1.5rem',marginBottom:'2rem'}}>
            <p style={{fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--sage)',marginBottom:'1rem'}}>For custom orders, include:</p>
            {['The piece you need (table, chair, shelf, etc.)','Dimensions — width, depth, height in cm','Wood preference (oak, pine, smoked oak)','Finish preference','Delivery location and timeline'].map((item,i) => (
              <div key={i} style={{display:'flex',alignItems:'flex-start',gap:'.7rem',marginBottom:'.5rem',fontSize:'.75rem',color:'var(--text-mid)'}}>
                <span style={{width:'5px',height:'5px',borderRadius:'50%',background:'var(--sand)',flexShrink:0,marginTop:'.5rem'}}/>
                {item}
              </div>
            ))}
          </div>

          {/* WhatsApp direct */}
          <a href="https://wa.me/254110563865?text=Hi%20Randere!%20I'd%20like%20to%20discuss%20a%20custom%20furniture%20order." target="_blank" rel="noreferrer"
            className="btn reveal rd3"
            style={{display:'inline-flex',alignItems:'center',gap:'.6rem',padding:'1rem 1.8rem',background:'#25D366',color:'white',fontFamily:'var(--fb)',fontSize:'.72rem',fontWeight:500,letterSpacing:'.1em',textTransform:'uppercase',textDecoration:'none',borderRadius:'2px',transition:'opacity .2s',marginBottom:'1rem'}}
            onMouseEnter={e=>e.currentTarget.style.opacity='.88'}
            onMouseLeave={e=>e.currentTarget.style.opacity='1'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
            Start on WhatsApp
          </a>
        </div>

        {/* Form */}
        <div className="reveal rd1">
          {done ? (
            <div style={{textAlign:'center',padding:'3rem',background:'var(--cream)'}}>
              <div style={{width:'50px',height:'50px',borderRadius:'50%',background:'var(--teal)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem',color:'var(--ivory)',fontSize:'1.1rem'}}>✓</div>
              <p style={{fontFamily:'var(--fd)',fontSize:'1.5rem',color:'var(--teal)',marginBottom:'.5rem'}}>Message sent.</p>
              <p style={{fontSize:'.78rem',color:'var(--text-muted)'}}>We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <div style={{background:'var(--ivory)',border:'1px solid var(--border)',padding:'2rem'}}>
              <p style={{fontFamily:'var(--fd)',fontSize:'1.3rem',color:'var(--teal)',marginBottom:'.4rem'}}>Send a Message</p>
              <p style={{fontSize:'.72rem',color:'var(--text-muted)',marginBottom:'1.8rem',lineHeight:1.6}}>We read every message and respond personally.</p>

              <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}} className="form-row-2">
                  <div className="field">
                    <label>Name *</label>
                    <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/>
                  </div>
                  <div className="field">
                    <label>Email *</label>
                    <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com"/>
                  </div>
                </div>
                <div className="field">
                  <label>Phone / WhatsApp</label>
                  <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+254 7XX XXX XXX"/>
                </div>
                <div className="field">
                  <label>Subject *</label>
                  <select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="custom">Custom Order</option>
                    <option value="delivery">Delivery</option>
                    <option value="care">Care & Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="field">
                  <label>Message *</label>
                  <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Describe your inquiry — be as specific as possible." style={{minHeight:'120px'}}/>
                </div>
              </div>

              {error && <p style={{fontSize:'.72rem',color:'#8B2E2E',marginTop:'.8rem'}}>{error}</p>}

              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'1.2rem',flexWrap:'wrap',gap:'1rem'}}>
                <p style={{fontSize:'.62rem',color:'var(--text-muted)',maxWidth:'220px',lineHeight:1.5}}>We respond within 24 hours. For urgent matters, WhatsApp is fastest.</p>
                <button onClick={handleSubmit} disabled={submitting} className="btn btn-primary" style={{opacity:submitting?.65:1}}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
