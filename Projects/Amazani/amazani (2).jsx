import { useState, useEffect, useRef } from "react";

// ─── Color Palette (extracted from shoe photo) ───────────────────────────────
// Primary: Deep forest green  #1A3328
// Accent:  Warm cream/sand    #DEC89A
// BG:      Muted grey-white   #F0EDE8
// Dark:    Near-black green   #0E1F17
// Mid:     Sage               #4A6B58

const COLORS = {
  primary: "#1A3328",
  primaryLight: "#2A5040",
  primaryMid: "#3D6B55",
  cream: "#DEC89A",
  creamLight: "#EFE0C0",
  creamDark: "#C4A875",
  bg: "#F0EDE8",
  bgDark: "#E5E0D8",
  dark: "#0E1F17",
  white: "#FAFAF8",
  grey: "#9A9590",
  greyLight: "#C8C4BC",
};

// ─── Mock Product Data ────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Tops", "Bottoms", "Shoes", "Outerwear", "Accessories", "Bags", "Vintage"];

const PRODUCTS = [
  { id: 1, name: "Vans SK8-Hi Forest", price: 2800, originalPrice: 5500, category: "Shoes", badge: "Hot", rating: 4.8, reviews: 124, color: "Green/Cream", sizes: ["38","39","40","41","42","43"], description: "Iconic high-top skate shoes in deep forest suede. Barely worn, pristine condition.", img: null, tag: "shoes" },
  { id: 2, name: "Olive Trench Coat", price: 3200, originalPrice: 8900, category: "Outerwear", badge: "New", rating: 4.9, reviews: 87, color: "Olive", sizes: ["XS","S","M","L","XL"], description: "Timeless trench in military olive. Classic double-breasted silhouette.", img: null, tag: "coat" },
  { id: 3, name: "Cream Linen Blazer", price: 1800, originalPrice: 4500, category: "Tops", badge: "Sale", rating: 4.7, reviews: 62, color: "Cream", sizes: ["S","M","L"], description: "Lightweight linen blazer in natural cream. Perfect for layering.", img: null, tag: "blazer" },
  { id: 4, name: "Forest Corduroy Pants", price: 1500, originalPrice: 3800, category: "Bottoms", badge: null, rating: 4.6, reviews: 45, color: "Green", sizes: ["28","30","32","34","36"], description: "Rich forest green corduroy. Wide-leg cut, barely worn.", img: null, tag: "pants" },
  { id: 5, name: "Vintage Leather Tote", price: 2200, originalPrice: 6200, category: "Bags", badge: "Rare", rating: 5.0, reviews: 33, color: "Tan", sizes: ["One Size"], description: "Full-grain leather tote. Develops beautiful patina with age.", img: null, tag: "bag" },
  { id: 6, name: "Sage Wool Sweater", price: 1200, originalPrice: 2900, category: "Tops", badge: null, rating: 4.5, reviews: 91, color: "Sage", sizes: ["S","M","L","XL"], description: "Soft merino wool in muted sage. Relaxed boxy fit.", img: null, tag: "sweater" },
  { id: 7, name: "Beige Cargo Trousers", price: 1400, originalPrice: 3200, category: "Bottoms", badge: "New", rating: 4.7, reviews: 58, color: "Beige", sizes: ["28","30","32","34"], description: "Multi-pocket utility trousers in warm beige canvas.", img: null, tag: "cargo" },
  { id: 8, name: "Leather Belt & Wallet Set", price: 900, originalPrice: 2400, category: "Accessories", badge: "Set", rating: 4.8, reviews: 112, color: "Brown", sizes: ["One Size"], description: "Hand-stitched leather set. Rich cognac brown.", img: null, tag: "belt" },
  { id: 9, name: "Vintage Denim Jacket", price: 2600, originalPrice: 5800, category: "Outerwear", badge: "Vintage", rating: 4.9, reviews: 76, color: "Indigo", sizes: ["S","M","L","XL"], description: "Classic 90s denim jacket with beautiful fading.", img: null, tag: "denim" },
  { id: 10, name: "Cream Knit Cardigan", price: 1600, originalPrice: 3900, category: "Tops", badge: null, rating: 4.6, reviews: 48, color: "Cream", sizes: ["XS","S","M","L"], description: "Chunky knit cardigan in warm cream. Oversized vintage fit.", img: null, tag: "cardigan" },
  { id: 11, name: "Canvas Weekender Bag", price: 1900, originalPrice: 4100, category: "Bags", badge: "Popular", rating: 4.8, reviews: 99, color: "Olive/Tan", sizes: ["One Size"], description: "Waxed canvas duffle. Perfect for weekend adventures.", img: null, tag: "duffle" },
  { id: 12, name: "Forest Suede Loafers", price: 2100, originalPrice: 4800, category: "Shoes", badge: null, rating: 4.7, reviews: 67, color: "Green", sizes: ["38","39","40","41","42"], description: "Penny loafers in deep forest suede. Minimal wear.", img: null, tag: "loafer" },
];

// ─── SVG Logo ─────────────────────────────────────────────────────────────────
const GoatHornLogo = ({ size = 40, color = COLORS.cream }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 80 68" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left horn */}
    <path d="M22 58 C18 50 10 40 8 28 C6 18 10 8 16 4 C20 2 24 4 26 8 C28 14 24 22 22 30 C20 38 22 48 26 54" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    {/* Right horn */}
    <path d="M58 58 C62 50 70 40 72 28 C74 18 70 8 64 4 C60 2 56 4 54 8 C52 14 56 22 58 30 C60 38 58 48 54 54" stroke={color} strokeWidth="3.5" strokeLinecap="round" fill="none"/>
    {/* Head */}
    <ellipse cx="40" cy="56" rx="14" ry="10" fill={color} opacity="0.15" stroke={color} strokeWidth="2"/>
    {/* Nose bridge */}
    <path d="M36 52 L44 52" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    {/* Eyes */}
    <circle cx="34" cy="50" r="1.5" fill={color}/>
    <circle cx="46" cy="50" r="1.5" fill={color}/>
    {/* Beard */}
    <path d="M37 64 C38 67 40 68 42 67 C44 66 43 64 40 64" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Inner horn details */}
    <path d="M20 22 C22 20 22 16 21 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M60 22 C58 20 58 16 59 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

// ─── Product Card Visual (SVG placeholders per category) ─────────────────────
const ProductVisual = ({ tag, category }) => {
  const visuals = {
    shoes: (
      <g>
        <ellipse cx="80" cy="110" rx="55" ry="12" fill="#0E1F17" opacity="0.15"/>
        <path d="M35 100 C30 85 32 70 42 62 C52 54 68 54 78 58 L95 60 C105 62 110 70 108 80 C106 88 98 95 88 97 L50 100 Z" fill={COLORS.primary}/>
        <path d="M88 60 C92 58 98 60 102 66 C106 72 106 80 100 84" stroke={COLORS.cream} strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M42 80 L85 78" stroke={COLORS.cream} strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
        <path d="M44 86 L83 84" stroke={COLORS.cream} strokeWidth="2.5" strokeLinecap="round" opacity="0.4"/>
        <rect x="30" y="97" width="82" height="10" rx="4" fill={COLORS.white}/>
      </g>
    ),
    coat: (
      <g>
        <ellipse cx="80" cy="115" rx="45" ry="8" fill="#0E1F17" opacity="0.1"/>
        <path d="M50 30 L40 115 L120 115 L110 30 Z" fill={COLORS.primaryLight} opacity="0.9"/>
        <path d="M50 30 L60 55 L80 50 L100 55 L110 30" fill={COLORS.primaryMid}/>
        <rect x="78" y="50" width="4" height="50" fill={COLORS.cream} opacity="0.4"/>
        <circle cx="80" cy="70" r="3" fill={COLORS.cream}/>
        <circle cx="80" cy="84" r="3" fill={COLORS.cream}/>
        <circle cx="80" cy="98" r="3" fill={COLORS.cream}/>
        <path d="M40 50 L55 60" stroke={COLORS.cream} strokeWidth="2" opacity="0.5"/>
        <path d="M120 50 L105 60" stroke={COLORS.cream} strokeWidth="2" opacity="0.5"/>
      </g>
    ),
    blazer: (
      <g>
        <ellipse cx="80" cy="115" rx="40" ry="7" fill="#0E1F17" opacity="0.1"/>
        <path d="M55 35 L45 115 L115 115 L105 35 Z" fill={COLORS.creamLight}/>
        <path d="M55 35 L65 55 L80 48 L95 55 L105 35" fill={COLORS.cream}/>
        <path d="M80 48 L80 115" stroke={COLORS.creamDark} strokeWidth="2" opacity="0.5"/>
        <path d="M45 60 L58 68" stroke={COLORS.creamDark} strokeWidth="2"/>
        <path d="M115 60 L102 68" stroke={COLORS.creamDark} strokeWidth="2"/>
      </g>
    ),
    pants: (
      <g>
        <ellipse cx="80" cy="118" rx="40" ry="7" fill="#0E1F17" opacity="0.1"/>
        <rect x="55" y="30" width="50" height="40" rx="4" fill={COLORS.primary}/>
        <path d="M55 70 L60 118 L77 118 L80 85 L83 118 L100 118 L105 70 Z" fill={COLORS.primaryLight}/>
        <line x1="80" y1="70" x2="80" y2="118" stroke={COLORS.primary} strokeWidth="2"/>
        <rect x="60" y="35" width="15" height="8" rx="2" fill={COLORS.cream} opacity="0.3"/>
      </g>
    ),
    bag: (
      <g>
        <ellipse cx="80" cy="118" rx="42" ry="7" fill="#0E1F17" opacity="0.1"/>
        <path d="M45 65 L48 115 L112 115 L115 65 Z" fill="#C4956A"/>
        <rect x="45" y="60" width="70" height="10" rx="3" fill="#A87850"/>
        <path d="M65 60 C65 45 95 45 95 60" stroke="#A87850" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <line x1="45" y1="85" x2="115" y2="85" stroke="#A87850" strokeWidth="2" opacity="0.5"/>
        <rect x="72" y="80" width="16" height="10" rx="2" fill="#8B6340"/>
        <circle cx="80" cy="85" r="2" fill="#C4956A"/>
      </g>
    ),
    sweater: (
      <g>
        <ellipse cx="80" cy="115" rx="42" ry="7" fill="#0E1F17" opacity="0.1"/>
        <path d="M52 40 L44 115 L116 115 L108 40 Z" fill={COLORS.primaryMid} opacity="0.8"/>
        <path d="M52 40 L62 50 L80 44 L98 50 L108 40" fill={COLORS.primaryLight}/>
        <path d="M44 60 L36 90 L52 92" fill={COLORS.primaryMid} opacity="0.6"/>
        <path d="M116 60 L124 90 L108 92" fill={COLORS.primaryMid} opacity="0.6"/>
        {[50,60,70,80,90,100].map(y => <line key={y} x1="48" x2="112" y1={y} y2={y} stroke={COLORS.primaryLight} strokeWidth="1.5" opacity="0.4"/>)}
        <path d="M68 44 C70 38 90 38 92 44" stroke={COLORS.cream} strokeWidth="2" fill="none"/>
      </g>
    ),
    cargo: (
      <g>
        <ellipse cx="80" cy="118" rx="40" ry="7" fill="#0E1F17" opacity="0.1"/>
        <rect x="55" y="30" width="50" height="35" rx="3" fill="#C8B898"/>
        <path d="M55 65 L58 118 L76 118 L80 85 L84 118 L102 118 L105 65 Z" fill="#D4C4A8"/>
        <rect x="57" y="80" width="14" height="18" rx="2" fill="#C0AD8A" stroke="#B09A7A" strokeWidth="1"/>
        <rect x="90" y="80" width="14" height="18" rx="2" fill="#C0AD8A" stroke="#B09A7A" strokeWidth="1"/>
      </g>
    ),
    belt: (
      <g>
        <ellipse cx="80" cy="115" rx="50" ry="8" fill="#0E1F17" opacity="0.1"/>
        <rect x="30" y="72" width="100" height="14" rx="7" fill="#8B6340"/>
        <rect x="30" y="72" width="100" height="14" rx="7" fill="none" stroke="#C4956A" strokeWidth="1.5"/>
        <rect x="72" y="69" width="16" height="20" rx="2" fill="#C4956A"/>
        <path d="M77 79 L83 79 M80 75 L80 83" stroke="#8B6340" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="55" y="94" width="50" height="34" rx="4" fill="#A87850"/>
        <rect x="57" y="96" width="46" height="30" rx="3" fill="#8B6340" opacity="0.3"/>
        <text x="80" y="116" textAnchor="middle" fill={COLORS.cream} fontSize="9" fontFamily="serif" opacity="0.7">AMAZANI</text>
      </g>
    ),
    denim: (
      <g>
        <ellipse cx="80" cy="115" rx="42" ry="7" fill="#0E1F17" opacity="0.1"/>
        <path d="M50 35 L42 115 L118 115 L110 35 Z" fill="#3D5A8A" opacity="0.85"/>
        <path d="M50 35 L60 52 L80 46 L100 52 L110 35" fill="#4A6AA0"/>
        <path d="M42 55 L34 88 L50 90" fill="#3D5A8A" opacity="0.7"/>
        <path d="M118 55 L126 88 L110 90" fill="#3D5A8A" opacity="0.7"/>
        <rect x="66" y="38" width="28" height="3" rx="1" fill="#6B8DC0" opacity="0.5"/>
        {[0.2,0.4,0.6,0.8].map((op,i) => <line key={i} x1="44" x2="116" y1={65+i*12} y2={65+i*12} stroke="#6B8DC0" strokeWidth="1" opacity={op}/>)}
      </g>
    ),
    cardigan: (
      <g>
        <ellipse cx="80" cy="115" rx="42" ry="7" fill="#0E1F17" opacity="0.1"/>
        <path d="M52 38 L42 115 L118 115 L108 38 Z" fill={COLORS.creamLight}/>
        <path d="M52 38 L62 52 L80 46 L98 52 L108 38" fill={COLORS.cream}/>
        <path d="M80 46 L80 115" stroke={COLORS.creamDark} strokeWidth="2.5" opacity="0.6"/>
        {[65,75,85,95,105].map(y => <circle key={y} cx="80" cy={y} r="3" fill={COLORS.creamDark} opacity="0.7"/>)}
        <path d="M42 58 L34 90 L50 92" fill={COLORS.creamLight} opacity="0.7"/>
        <path d="M118 58 L126 90 L110 92" fill={COLORS.creamLight} opacity="0.7"/>
      </g>
    ),
    duffle: (
      <g>
        <ellipse cx="80" cy="118" rx="50" ry="8" fill="#0E1F17" opacity="0.1"/>
        <ellipse cx="80" cy="85" rx="42" ry="28" fill="#5A6A45"/>
        <ellipse cx="80" cy="85" rx="38" ry="24" fill="#4A5A38" opacity="0.5"/>
        <path d="M50 75 C50 65 110 65 110 75" stroke="#8A9A6A" strokeWidth="3" fill="none"/>
        <path d="M38 82 C30 72 30 60 38 55" stroke="#8A9A6A" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M122 82 C130 72 130 60 122 55" stroke="#8A9A6A" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <line x1="38" y1="55" x2="122" y2="55" stroke="#8A9A6A" strokeWidth="4" strokeLinecap="round"/>
        <rect x="74" y="78" width="12" height="7" rx="2" fill="#3A4A28"/>
      </g>
    ),
    loafer: (
      <g>
        <ellipse cx="80" cy="112" rx="52" ry="10" fill="#0E1F17" opacity="0.15"/>
        <path d="M32 98 C28 82 34 66 46 58 C58 50 74 52 84 56 L100 58 C112 60 118 70 114 82 C110 92 100 98 88 100 L45 102 Z" fill={COLORS.primaryLight}/>
        <path d="M50 72 C55 68 65 68 72 72" stroke={COLORS.cream} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M80 56 C84 52 92 54 96 62" stroke={COLORS.cream} strokeWidth="2" fill="none" opacity="0.5"/>
        <rect x="28" y="98" width="88" height="10" rx="4" fill={COLORS.white}/>
        <rect x="30" y="106" width="84" height="5" rx="2" fill={COLORS.greyLight}/>
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 160 130" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <rect width="160" height="130" fill={COLORS.bg}/>
      {visuals[tag] || visuals.coat}
    </svg>
  );
};

// ─── Badge Component ──────────────────────────────────────────────────────────
const Badge = ({ text }) => {
  const colors = { Hot: "#C4421A", New: COLORS.primaryMid, Sale: "#B8860B", Rare: "#7B4F9E", Set: COLORS.grey, Vintage: "#8B5E3C", Popular: COLORS.primary };
  return (
    <span style={{ background: colors[text] || COLORS.primary, color: COLORS.white, fontSize: "10px", fontWeight: 700, padding: "3px 8px", borderRadius: "2px", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>
      {text}
    </span>
  );
};

// ─── Star Rating ──────────────────────────────────────────────────────────────
const Stars = ({ rating, size = 12 }) => (
  <span style={{ color: COLORS.creamDark, fontSize: size, letterSpacing: "1px" }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
  </span>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function AmazaniApp() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [notification, setNotification] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2800);
  };

  const addToCart = (product, size) => {
    const key = `${product.id}-${size}`;
    setCart(prev => {
      const existing = prev.find(i => i.key === key);
      if (existing) return prev.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, size, qty: 1, key }];
    });
    showNotification(`"${product.name}" added to cart`);
  };

  const removeFromCart = (key) => setCart(prev => prev.filter(i => i.key !== key));
  const updateQty = (key, delta) => {
    setCart(prev => prev.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter(i => i.qty > 0));
  };
  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filtered = PRODUCTS
    .filter(p => selectedCategory === "All" || p.category === selectedCategory)
    .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const savings = selectedProduct ? selectedProduct.originalPrice - selectedProduct.price : 0;
  const savingsPct = selectedProduct ? Math.round((savings / selectedProduct.originalPrice) * 100) : 0;

  // ── Styles ──────────────────────────────────────────────────────────────────
  const S = {
    app: { fontFamily: "'Cormorant Garamond', Georgia, serif", background: COLORS.bg, minHeight: "100vh", color: COLORS.dark, overflowX: "hidden" },
    
    // Header
    header: { background: COLORS.primary, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, position: "sticky", top: 0, zIndex: 100, boxShadow: `0 2px 20px rgba(0,0,0,0.3)` },
    logo: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textDecoration: "none" },
    logoText: { color: COLORS.cream, fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, letterSpacing: "0.12em", lineHeight: 1 },
    logoSub: { color: COLORS.creamLight, fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", opacity: 0.75 },
    headerActions: { display: "flex", alignItems: "center", gap: 8 },
    headerBtn: { background: "none", border: "none", color: COLORS.cream, cursor: "pointer", padding: "8px 10px", borderRadius: 6, fontSize: 20, display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s" },
    
    // Hero
    hero: { background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.primary} 40%, ${COLORS.primaryMid} 100%)`, padding: "80px 24px 72px", textAlign: "center", position: "relative", overflow: "hidden" },
    heroTitle: { color: COLORS.cream, fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(42px, 8vw, 80px)", fontWeight: 700, letterSpacing: "0.04em", lineHeight: 1.05, marginBottom: 16, transition: "all 0.8s ease" },
    heroSub: { color: COLORS.creamLight, fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(14px, 2.5vw, 17px)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 36, opacity: 0.85 },
    heroBtn: { background: COLORS.cream, color: COLORS.dark, border: "none", padding: "14px 40px", fontSize: 14, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", borderRadius: 2, marginRight: 12, transition: "all 0.2s" },
    heroBtn2: { background: "transparent", color: COLORS.cream, border: `1.5px solid ${COLORS.cream}`, padding: "13px 32px", fontSize: 14, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", borderRadius: 2, transition: "all 0.2s" },
    heroBadge: { display: "inline-block", background: `${COLORS.cream}20`, border: `1px solid ${COLORS.cream}40`, color: COLORS.creamLight, padding: "6px 18px", borderRadius: 20, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: 20 },

    // Stats bar
    statsBar: { background: COLORS.dark, padding: "14px 24px", display: "flex", justifyContent: "center", gap: "60px", flexWrap: "wrap" },
    statItem: { textAlign: "center", color: COLORS.cream },
    statNum: { fontSize: 22, fontWeight: 700, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" },
    statLabel: { fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.65, fontFamily: "'DM Sans', sans-serif" },

    // Filter bar
    filterBar: { background: COLORS.white, borderBottom: `1px solid ${COLORS.bgDark}`, padding: "0 24px", display: "flex", alignItems: "center", gap: 0, overflowX: "auto", position: "sticky", top: 72, zIndex: 90 },
    filterBtn: (active) => ({ background: "none", border: "none", padding: "16px 18px", fontSize: 13, fontWeight: active ? 700 : 500, color: active ? COLORS.primary : COLORS.grey, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", borderBottom: active ? `2px solid ${COLORS.primary}` : "2px solid transparent", whiteSpace: "nowrap", letterSpacing: "0.02em", transition: "all 0.2s" }),

    // Product section
    section: { padding: "40px 24px 60px", maxWidth: 1280, margin: "0 auto" },
    sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 },
    sectionTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 700, color: COLORS.primary, letterSpacing: "0.03em" },
    resultsCount: { color: COLORS.grey, fontSize: 13, fontFamily: "'DM Sans', sans-serif" },
    sortSelect: { border: `1px solid ${COLORS.bgDark}`, background: COLORS.white, color: COLORS.dark, padding: "8px 14px", borderRadius: 4, fontSize: 13, fontFamily: "'DM Sans', sans-serif", cursor: "pointer", outline: "none" },
    
    // Grid
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 },
    
    // Card
    card: { background: COLORS.white, borderRadius: 8, overflow: "hidden", boxShadow: `0 2px 12px rgba(0,0,0,0.07)`, cursor: "pointer", transition: "transform 0.22s, box-shadow 0.22s", position: "relative" },
    cardImg: { height: 240, background: COLORS.bg, position: "relative", overflow: "hidden" },
    cardBadgeWrap: { position: "absolute", top: 12, left: 12, zIndex: 2 },
    wishBtn: { position: "absolute", top: 10, right: 10, background: COLORS.white, border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", zIndex: 2, fontSize: 16 },
    cardBody: { padding: "16px 18px 18px" },
    cardName: { fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 700, color: COLORS.dark, marginBottom: 4, letterSpacing: "0.01em" },
    cardMeta: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 },
    cardPrice: { fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, color: COLORS.primary },
    cardOriginal: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey, textDecoration: "line-through" },
    cardDiscount: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#C4421A", fontWeight: 700, background: "#FDECEA", padding: "2px 6px", borderRadius: 2 },
    addBtn: { width: "100%", background: COLORS.primary, color: COLORS.cream, border: "none", padding: "11px", fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", borderRadius: 4, fontFamily: "'DM Sans', sans-serif", marginTop: 12, transition: "background 0.2s" },

    // Overlay / Modal
    overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 },
    modal: { background: COLORS.white, borderRadius: 12, maxWidth: 840, width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px rgba(0,0,0,0.35)" },
    modalGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 },
    modalImgWrap: { background: COLORS.bg, padding: 32, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 380 },
    modalBody: { padding: 36, display: "flex", flexDirection: "column", gap: 16 },
    modalTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: COLORS.dark, letterSpacing: "0.02em" },
    sizeGrid: { display: "flex", flexWrap: "wrap", gap: 8 },
    sizeBtn: (selected) => ({ border: `1.5px solid ${selected ? COLORS.primary : COLORS.bgDark}`, background: selected ? COLORS.primary : COLORS.white, color: selected ? COLORS.cream : COLORS.dark, padding: "7px 14px", borderRadius: 4, cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: selected ? 700 : 400, transition: "all 0.15s" }),
    modalAddBtn: { background: COLORS.cream, color: COLORS.dark, border: "none", padding: "14px 24px", fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", borderRadius: 4, fontFamily: "'DM Sans', sans-serif", flex: 1, transition: "background 0.2s" },
    closeBtn: { position: "absolute", top: 16, right: 16, background: COLORS.white, border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" },

    // Cart
    cartPanel: { position: "fixed", top: 0, right: 0, width: 400, maxWidth: "100vw", height: "100vh", background: COLORS.white, boxShadow: "-8px 0 40px rgba(0,0,0,0.18)", zIndex: 300, display: "flex", flexDirection: "column" },
    cartHeader: { padding: "22px 24px", borderBottom: `1px solid ${COLORS.bgDark}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: COLORS.primary },
    cartTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: COLORS.cream, letterSpacing: "0.05em" },
    cartList: { flex: 1, overflowY: "auto", padding: "16px 24px" },
    cartItem: { display: "flex", gap: 14, padding: "14px 0", borderBottom: `1px solid ${COLORS.bgDark}` },
    cartItemImg: { width: 72, height: 72, borderRadius: 6, background: COLORS.bg, overflow: "hidden", flexShrink: 0 },
    cartItemName: { fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fontWeight: 700, color: COLORS.dark },
    cartItemMeta: { fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.grey },
    cartItemPrice: { fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: COLORS.primary },
    qtyControl: { display: "flex", alignItems: "center", gap: 8, marginTop: 6 },
    qtyBtn: { background: COLORS.bg, border: "none", width: 28, height: 28, borderRadius: 4, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
    cartFooter: { padding: "20px 24px", borderTop: `1px solid ${COLORS.bgDark}` },
    checkoutBtn: { width: "100%", background: COLORS.cream, color: COLORS.dark, border: "none", padding: "15px", fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", borderRadius: 4, fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s" },

    // Notification
    notif: { position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: COLORS.primary, color: COLORS.cream, padding: "12px 28px", borderRadius: 6, fontSize: 13, fontFamily: "'DM Sans', sans-serif", zIndex: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.3)", whiteSpace: "nowrap", border: `1px solid ${COLORS.primaryMid}` },

    // Checkout
    checkoutForm: { background: COLORS.white, borderRadius: 12, maxWidth: 540, width: "100%", padding: 40, boxShadow: "0 24px 80px rgba(0,0,0,0.35)", maxHeight: "90vh", overflowY: "auto" },
    input: { width: "100%", border: `1px solid ${COLORS.bgDark}`, borderRadius: 4, padding: "11px 14px", fontSize: 14, fontFamily: "'DM Sans', sans-serif", color: COLORS.dark, background: COLORS.white, boxSizing: "border-box", outline: "none" },
    label: { fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: COLORS.grey, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 6 },

    // Banner
    banner: { background: COLORS.dark, padding: "12px", textAlign: "center", color: COLORS.cream, fontSize: 12, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.12em", textTransform: "uppercase" },

    // Search bar
    searchBar: { position: "fixed", top: 72, left: 0, right: 0, zIndex: 95, background: COLORS.white, padding: "16px 24px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", borderBottom: `1px solid ${COLORS.bgDark}`, display: "flex", gap: 12, alignItems: "center" },
    searchInput: { flex: 1, border: `1.5px solid ${COLORS.primary}`, borderRadius: 4, padding: "10px 16px", fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: "none" },

    // Footer
    footer: { background: COLORS.dark, color: COLORS.creamLight, padding: "48px 24px 24px" },
    footerGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 40 },
    footerTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, color: COLORS.cream, marginBottom: 16, letterSpacing: "0.05em" },
    footerLink: { color: COLORS.greyLight, fontSize: 13, fontFamily: "'DM Sans', sans-serif", display: "block", marginBottom: 10, cursor: "pointer", letterSpacing: "0.03em", transition: "color 0.2s" },
    footerBottom: { borderTop: `1px solid ${COLORS.primaryLight}`, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 },
    footerCopy: { color: COLORS.grey, fontSize: 12, fontFamily: "'DM Sans', sans-serif" },

    // Newsletter
    newsletter: { background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.dark})`, padding: "56px 24px", textAlign: "center" },
    newsletterTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 700, color: COLORS.cream, marginBottom: 10 },
    newsletterSub: { color: COLORS.creamLight, fontFamily: "'DM Sans', sans-serif", fontSize: 14, opacity: 0.8, marginBottom: 28 },
    newsletterInput: { border: `1.5px solid ${COLORS.cream}60`, background: "transparent", color: COLORS.cream, padding: "12px 20px", borderRadius: "2px 0 0 2px", fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none", width: 260 },
    newsletterBtn: { background: COLORS.cream, color: COLORS.dark, border: "none", padding: "12px 24px", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", borderRadius: "0 2px 2px 0" },

    // Promo strip
    promoStrip: { background: COLORS.cream, padding: "18px 24px", display: "flex", justifyContent: "center", gap: "48px", flexWrap: "wrap" },
    promoItem: { display: "flex", alignItems: "center", gap: 10, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.dark, fontWeight: 600, letterSpacing: "0.05em" },
  };

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        html{scroll-behavior:smooth;}
        ::-webkit-scrollbar{width:6px;height:6px;}
        ::-webkit-scrollbar-track{background:${COLORS.bg};}
        ::-webkit-scrollbar-thumb{background:${COLORS.primaryMid};border-radius:3px;}
        .card-hover:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(0,0,0,0.14)!important;}
        .add-btn:hover{background:${COLORS.primaryLight}!important;}
        .header-btn:hover{background:rgba(255,255,255,0.1);}
        .checkout-btn:hover{background:${COLORS.creamDark}!important;}
        .filter-btn:hover{color:${COLORS.primary}!important;}
        .wishbtn:hover{color:${COLORS.primary};}
        .footer-link:hover{color:${COLORS.cream}!important;}
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
        @keyframes slideIn{from{transform:translateX(100%);}to{transform:translateX(0);}}
        @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
        @keyframes popIn{from{opacity:0;transform:translate(-50%,12px);}to{opacity:1;transform:translate(-50%,0);}}
        .hero-enter{animation:fadeSlideUp 0.9s ease forwards;}
        .cart-panel{animation:slideIn 0.3s ease;}
        .modal-enter{animation:fadeIn 0.25s ease;}
        .notif-pop{animation:popIn 0.3s ease;}
        .size-btn:hover{border-color:${COLORS.primary}!important;background:${COLORS.bg}!important;}
        .modal-add:hover{background:${COLORS.creamDark}!important;}
        input::placeholder{color:${COLORS.greyLight};}
      `}</style>

      <div style={S.app}>
        {/* Announcement Banner */}
        <div style={S.banner}>🌿 Free delivery in Nairobi | Orders over KSh 3,000 — Use code AMAZANI10 for 10% off</div>

        {/* Header */}
        <header style={S.header}>
          <div style={S.logo}>
            <GoatHornLogo size={40} color={COLORS.cream} />
            <div>
              <div style={S.logoText}>AMAZANI</div>
              <div style={S.logoSub}>Nairobi Thrift</div>
            </div>
          </div>

          <div style={S.headerActions}>
            <button className="header-btn" style={S.headerBtn} onClick={() => setSearchOpen(!searchOpen)} title="Search">
              <span>🔍</span>
            </button>
            <button className="header-btn" style={S.headerBtn} title="Wishlist">
              <span>♡</span>
              {wishlist.length > 0 && <span style={{ background: COLORS.cream, color: COLORS.dark, borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginLeft: -4 }}>{wishlist.length}</span>}
            </button>
            <button className="header-btn" style={{ ...S.headerBtn, position: "relative" }} onClick={() => setCartOpen(true)} title="Cart">
              <span>🛒</span>
              {cartCount > 0 && <span style={{ background: COLORS.cream, color: COLORS.dark, borderRadius: "50%", width: 20, height: 20, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginLeft: -2 }}>{cartCount}</span>}
            </button>
          </div>
        </header>

        {/* Search Bar */}
        {searchOpen && (
          <div style={S.searchBar}>
            <input style={S.searchInput} placeholder="Search for tops, shoes, bags..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} autoFocus />
            <button style={{ background: COLORS.primary, color: COLORS.cream, border: "none", padding: "10px 20px", borderRadius: 4, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }} onClick={() => setSearchOpen(false)}>Done</button>
          </div>
        )}

        {/* Hero */}
        <section style={S.hero}>
          {/* Decorative circles */}
          {[[200,80,160,"0.04"],[100,200,100,"0.03"],[-60,160,200,"0.05"]].map(([l,t,s,o],i) => (
            <div key={i} style={{ position: "absolute", left: l, top: t, width: s, height: s, borderRadius: "50%", border: `1px solid ${COLORS.cream}`, opacity: o, pointerEvents: "none" }} />
          ))}
          <div style={{ position: "absolute", right: "10%", top: "50%", transform: "translateY(-50%)", opacity: 0.06, pointerEvents: "none" }}>
            <GoatHornLogo size={280} color={COLORS.cream} />
          </div>
          <div className="hero-enter" style={{ position: "relative", zIndex: 1 }}>
            <div style={S.heroBadge}>Nairobi's Finest Thrift Marketplace</div>
            <h1 style={S.heroTitle}>Wear Your<br /><em style={{ fontStyle: "italic" }}>Story</em></h1>
            <p style={S.heroSub}>Curated second-hand fashion — Premium quality · Affordable prices</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={S.heroBtn} onClick={() => document.getElementById("shop").scrollIntoView({ behavior: "smooth" })}>Shop Now</button>
              <button style={S.heroBtn2} onClick={() => { setSelectedCategory("Vintage"); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); }}>View Vintage →</button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div style={S.statsBar}>
          {[["2,400+","Items Listed"],["800+","Happy Customers"],["95%","5-Star Reviews"],["48hr","Fast Delivery"]].map(([n, l]) => (
            <div key={l} style={S.statItem}>
              <div style={S.statNum}>{n}</div>
              <div style={S.statLabel}>{l}</div>
            </div>
          ))}
        </div>

        {/* Promo Strip */}
        <div style={S.promoStrip}>
          {[["🚚","Free Nairobi Delivery"],["✔️","Quality Verified"],["🔄","Easy Returns"],["🌿","Sustainable Fashion"]].map(([ic, txt]) => (
            <div key={txt} style={S.promoItem}><span>{ic}</span> {txt}</div>
          ))}
        </div>

        {/* Category Filter */}
        <div style={S.filterBar}>
          {CATEGORIES.map(cat => (
            <button key={cat} className="filter-btn" style={S.filterBtn(selectedCategory === cat)} onClick={() => setSelectedCategory(cat)}>{cat}</button>
          ))}
        </div>

        {/* Product Section */}
        <div id="shop" style={S.section}>
          <div style={S.sectionHeader}>
            <div>
              <h2 style={S.sectionTitle}>{selectedCategory === "All" ? "All Items" : selectedCategory}</h2>
              <p style={{ ...S.resultsCount, marginTop: 4 }}>{filtered.length} items found</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {searchQuery && <span style={{ background: COLORS.bg, border: `1px solid ${COLORS.bgDark}`, padding: "6px 12px", borderRadius: 20, fontSize: 12, fontFamily: "'DM Sans', sans-serif", color: COLORS.grey }}>"{searchQuery}" ✕</span>}
              <select style={S.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: COLORS.grey }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22 }}>No items found</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, marginTop: 8 }}>Try a different search or category</p>
            </div>
          ) : (
            <div style={S.grid}>
              {filtered.map(product => {
                const disc = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                return (
                  <div key={product.id} className="card-hover" style={S.card} onClick={() => { setSelectedProduct(product); setSelectedSize(null); }}>
                    <div style={S.cardImg}>
                      <ProductVisual tag={product.tag} category={product.category} />
                      <div style={S.cardBadgeWrap}>{product.badge && <Badge text={product.badge} />}</div>
                      <button className="wishbtn" style={{ ...S.wishBtn, color: wishlist.includes(product.id) ? "#C4421A" : COLORS.grey }}
                        onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}>
                        {wishlist.includes(product.id) ? "♥" : "♡"}
                      </button>
                    </div>
                    <div style={S.cardBody}>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.grey, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>{product.category} · {product.color}</div>
                      <div style={S.cardName}>{product.name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                        <Stars rating={product.rating} />
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.grey }}>({product.reviews})</span>
                      </div>
                      <div style={S.cardMeta}>
                        <span style={S.cardPrice}>KSh {product.price.toLocaleString()}</span>
                        <span style={S.cardOriginal}>KSh {product.originalPrice.toLocaleString()}</span>
                        <span style={S.cardDiscount}>-{disc}%</span>
                      </div>
                      <button className="add-btn" style={S.addBtn} onClick={e => { e.stopPropagation(); setSelectedProduct(product); setSelectedSize(null); }}>
                        Select & Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Newsletter */}
        <section style={S.newsletter}>
          <div style={{ position: "relative", zIndex: 1 }}>
            <GoatHornLogo size={50} color={COLORS.cream} />
            <h2 style={S.newsletterTitle}>Stay in the Loop</h2>
            <p style={S.newsletterSub}>New drops every week. Be the first to know about fresh arrivals & exclusive deals.</p>
            <div style={{ display: "flex", justifyContent: "center", maxWidth: 460, margin: "0 auto" }}>
              <input style={S.newsletterInput} placeholder="your@email.com" />
              <button style={S.newsletterBtn}>Subscribe</button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={S.footer}>
          <div style={S.footerGrid}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <GoatHornLogo size={36} color={COLORS.cream} />
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: COLORS.cream }}>AMAZANI</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey, lineHeight: 1.7, maxWidth: 220 }}>Nairobi's curated thrift marketplace. Sustainable fashion for the modern African.</p>
            </div>
            <div>
              <div style={S.footerTitle}>Shop</div>
              {["New Arrivals","Best Sellers","Vintage","Flash Sales","All Items"].map(l => <span key={l} className="footer-link" style={S.footerLink} onClick={() => { setSelectedCategory(l === "Vintage" ? "Vintage" : "All"); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); }}>{l}</span>)}
            </div>
            <div>
              <div style={S.footerTitle}>Help</div>
              {["How It Works","Sizing Guide","Returns Policy","Sell With Us","FAQs"].map(l => <span key={l} className="footer-link" style={S.footerLink}>{l}</span>)}
            </div>
            <div>
              <div style={S.footerTitle}>Contact</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey, lineHeight: 2 }}>📍 Westlands, Nairobi<br />📞 +254 700 123 456<br />✉️ hello@amazani.co.ke</p>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {["IG","TT","FB","WA"].map(s => <button key={s} style={{ background: COLORS.primaryLight, border: "none", color: COLORS.cream, width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>{s}</button>)}
              </div>
            </div>
          </div>
          <div style={S.footerBottom}>
            <span style={S.footerCopy}>© 2025 Amazani. All rights reserved.</span>
            <span style={{ ...S.footerCopy, display: "flex", gap: 16 }}>
              {["Privacy","Terms","Cookies"].map(l => <span key={l} style={{ cursor: "pointer" }}>{l}</span>)}
            </span>
            <span style={{ ...S.footerCopy }}>🇰🇪 Made in Kenya</span>
          </div>
        </footer>

        {/* ── Product Modal ────────────────────────────────────────────────── */}
        {selectedProduct && !checkoutOpen && (
          <div className="modal-enter" style={S.overlay} onClick={() => setSelectedProduct(null)}>
            <div style={{ ...S.modal, position: "relative" }} onClick={e => e.stopPropagation()}>
              <button style={S.closeBtn} onClick={() => setSelectedProduct(null)}>✕</button>
              <div style={{ display: "grid", gridTemplateColumns: window.innerWidth > 600 ? "1fr 1fr" : "1fr" }}>
                <div style={S.modalImgWrap}>
                  <div style={{ width: "100%", maxWidth: 300, aspectRatio: "1/1" }}>
                    <ProductVisual tag={selectedProduct.tag} category={selectedProduct.category} />
                  </div>
                </div>
                <div style={S.modalBody}>
                  <div>
                    {selectedProduct.badge && <Badge text={selectedProduct.badge} />}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.grey, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                    {selectedProduct.category} · {selectedProduct.color}
                  </div>
                  <h2 style={S.modalTitle}>{selectedProduct.name}</h2>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Stars rating={selectedProduct.rating} size={14} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.grey }}>{selectedProduct.rating} ({selectedProduct.reviews} reviews)</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 700, color: COLORS.primary }}>KSh {selectedProduct.price.toLocaleString()}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.grey, textDecoration: "line-through" }}>KSh {selectedProduct.originalPrice.toLocaleString()}</span>
                    <span style={{ background: "#FDECEA", color: "#C4421A", padding: "3px 8px", borderRadius: 2, fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Save KSh {savings.toLocaleString()} ({savingsPct}%)</span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.grey, lineHeight: 1.7 }}>{selectedProduct.description}</p>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 700, color: COLORS.dark, marginBottom: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>Select Size</div>
                    <div style={S.sizeGrid}>
                      {selectedProduct.sizes.map(sz => (
                        <button key={sz} className="size-btn" style={S.sizeBtn(selectedSize === sz)} onClick={() => setSelectedSize(sz)}>{sz}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                    <button className="modal-add" style={S.modalAddBtn} onClick={() => {
                      if (!selectedSize) { showNotification("Please select a size first"); return; }
                      addToCart(selectedProduct, selectedSize);
                      setSelectedProduct(null);
                      setCartOpen(true);
                    }}>Add to Cart</button>
                    <button style={{ background: COLORS.primary, color: COLORS.cream, border: "none", padding: "14px", borderRadius: 4, cursor: "pointer", fontSize: 18 }} onClick={() => toggleWishlist(selectedProduct.id)}>
                      {wishlist.includes(selectedProduct.id) ? "♥" : "♡"}
                    </button>
                  </div>
                  <div style={{ display: "flex", gap: 16, paddingTop: 8, borderTop: `1px solid ${COLORS.bgDark}` }}>
                    {["🚚 Free Nairobi delivery", "✅ Verified condition", "🔄 7-day returns"].map(t => (
                      <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.grey }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Cart Panel ───────────────────────────────────────────────────── */}
        {cartOpen && (
          <>
            <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 299 }} onClick={() => setCartOpen(false)} />
            <div className="cart-panel" style={S.cartPanel}>
              <div style={S.cartHeader}>
                <span style={S.cartTitle}>Your Cart</span>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {cart.length > 0 && <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.creamLight }}>{cartCount} item{cartCount !== 1 ? "s" : ""}</span>}
                  <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: COLORS.cream, cursor: "pointer", fontSize: 22 }}>✕</button>
                </div>
              </div>

              <div style={S.cartList}>
                {cart.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.grey }}>
                    <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20 }}>Your cart is empty</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, marginTop: 8 }}>Discover amazing thrift finds</p>
                    <button style={{ marginTop: 20, background: COLORS.primary, color: COLORS.cream, border: "none", padding: "12px 28px", borderRadius: 4, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em" }} onClick={() => setCartOpen(false)}>Start Shopping</button>
                  </div>
                ) : cart.map(item => (
                  <div key={item.key} style={S.cartItem}>
                    <div style={S.cartItemImg}>
                      <ProductVisual tag={item.tag} category={item.category} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={S.cartItemName}>{item.name}</div>
                      <div style={S.cartItemMeta}>Size: {item.size} · {item.color}</div>
                      <div style={S.cartItemPrice}>KSh {(item.price * item.qty).toLocaleString()}</div>
                      <div style={S.qtyControl}>
                        <button style={S.qtyBtn} onClick={() => updateQty(item.key, -1)}>−</button>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                        <button style={S.qtyBtn} onClick={() => updateQty(item.key, 1)}>+</button>
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.grey, fontSize: 18, marginLeft: 8 }} onClick={() => removeFromCart(item.key)}>🗑</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {cart.length > 0 && (
                <div style={S.cartFooter}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey }}>
                    <span>Subtotal</span><span>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey }}>
                    <span>Delivery (Nairobi)</span><span style={{ color: "#2A7A3A", fontWeight: 700 }}>FREE</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: COLORS.dark }}>
                    <span>Total</span><span>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="checkout-btn" style={S.checkoutBtn} onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>
                    Proceed to Checkout →
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* ── Checkout Modal ───────────────────────────────────────────────── */}
        {checkoutOpen && !orderSuccess && (
          <div style={S.overlay}>
            <div style={S.checkoutForm}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: COLORS.dark }}>Checkout</h2>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.grey, marginTop: 2 }}>Total: KSh {cartTotal.toLocaleString()} · {cartCount} item{cartCount !== 1 ? "s" : ""}</p>
                </div>
                <button onClick={() => setCheckoutOpen(false)} style={{ background: COLORS.bg, border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", fontSize: 16 }}>✕</button>
              </div>

              <div style={{ display: "grid", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label style={S.label}>First Name</label><input style={S.input} placeholder="John" /></div>
                  <div><label style={S.label}>Last Name</label><input style={S.input} placeholder="Kamau" /></div>
                </div>
                <div><label style={S.label}>Phone Number</label><input style={S.input} placeholder="+254 7XX XXX XXX" /></div>
                <div><label style={S.label}>Email Address</label><input style={S.input} placeholder="john@example.com" /></div>
                <div><label style={S.label}>Delivery Area</label>
                  <select style={{ ...S.input, cursor: "pointer" }}>
                    {["Westlands","Kilimani","Karen","Ngong Road","Eastlands","CBD","Thika Road","Lang'ata","South B/C","Outside Nairobi"].map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div><label style={S.label}>Full Address / Landmark</label><input style={S.input} placeholder="e.g. Junction Mall, 2nd floor" /></div>
                <div>
                  <label style={S.label}>Payment Method</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 2 }}>
                    {[["📱","M-Pesa"],["💳","Card"],["🏦","Bank"],["💰","Cash on Delivery"]].map(([ic, lbl]) => (
                      <label key={lbl} style={{ border: `1.5px solid ${COLORS.bgDark}`, borderRadius: 6, padding: "12px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.dark }}>
                        <input type="radio" name="payment" style={{ accentColor: COLORS.primary }} /> {ic} {lbl}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ background: COLORS.bg, borderRadius: 8, padding: 16 }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 700, color: COLORS.grey, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Order Summary</div>
                  {cart.map(item => (
                    <div key={item.key} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                      <span style={{ color: COLORS.dark }}>{item.name} × {item.qty} <span style={{ color: COLORS.grey }}>({item.size})</span></span>
                      <span style={{ fontWeight: 700, color: COLORS.primary }}>KSh {(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: `1px solid ${COLORS.bgDark}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700 }}>
                    <span>Total</span><span style={{ color: COLORS.primary }}>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button style={{ ...S.checkoutBtn, background: COLORS.cream, borderRadius: 4, padding: 15, fontSize: 14 }}
                  onClick={() => { setOrderSuccess(true); setCart([]); }}>
                  🌿 Confirm Order — KSh {cartTotal.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Order Success ────────────────────────────────────────────────── */}
        {orderSuccess && (
          <div style={S.overlay}>
            <div style={{ background: COLORS.white, borderRadius: 12, padding: "56px 40px", textAlign: "center", maxWidth: 440, boxShadow: "0 24px 80px rgba(0,0,0,0.3)" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
              <GoatHornLogo size={52} color={COLORS.primary} />
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 700, color: COLORS.dark, marginTop: 16, marginBottom: 8 }}>Order Confirmed!</h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.grey, lineHeight: 1.8, marginBottom: 24 }}>
                Asante sana! 🇰🇪<br />Your Amazani order has been placed. We'll contact you within 2 hours to confirm delivery details.
              </p>
              <div style={{ background: COLORS.bg, borderRadius: 8, padding: "14px 20px", marginBottom: 24, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.grey }}>
                📞 Expect a call from <strong style={{ color: COLORS.dark }}>+254 700 123 456</strong>
              </div>
              <button style={{ background: COLORS.primary, color: COLORS.cream, border: "none", padding: "14px 40px", borderRadius: 4, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase" }}
                onClick={() => { setOrderSuccess(false); setCheckoutOpen(false); }}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {/* ── Notification ─────────────────────────────────────────────────── */}
        {notification && (
          <div className="notif-pop" style={S.notif}>✓ {notification}</div>
        )}
      </div>
    </>
  );
}
