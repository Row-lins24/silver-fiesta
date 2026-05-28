import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { ToastProvider } from './components/Toast';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Add responsive CSS rules once
const responsiveCSS = `
  @media (max-width: 768px) {
    .desktop-only { display: none !important; }
    .pd-grid { grid-template-columns: 1fr !important; }
    .cart-grid { grid-template-columns: 1fr !important; }
    .story-grid { grid-template-columns: 1fr !important; }
    .care-grid { grid-template-columns: 1fr !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
    .quick-grid { grid-template-columns: 1fr !important; gap: .5rem !important; }
    .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 1.5rem !important; }
    .form-row-2 { grid-template-columns: 1fr !important; }
    .marqueeScroll { animation-duration: 18s; }
  }
  @media (min-width: 769px) {
    .mobile-only { display: none !important; }
  }
  @keyframes marqueeScroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
`;

export default function App() {
  return (
    <ToastProvider>
      <style>{responsiveCSS}</style>
      <ScrollToTop/>
      <Nav/>
      <CartDrawer/>
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/shop" element={<Shop/>}/>
          <Route path="/product/:slug" element={<ProductDetail/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="*" element={
            <div style={{minHeight:'60vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'3rem',textAlign:'center'}}>
              <h1 style={{fontFamily:'var(--fd)',fontSize:'3rem',color:'var(--teal)',marginBottom:'1rem'}}>404</h1>
              <p style={{fontSize:'.85rem',color:'var(--text-muted)',marginBottom:'2rem'}}>This page doesn't exist.</p>
              <a href="/" className="btn btn-primary">Go Home</a>
            </div>
          }/>
        </Routes>
      </main>
      <Footer/>
    </ToastProvider>
  );
}
