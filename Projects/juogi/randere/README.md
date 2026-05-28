# Randere Furniture — Full Stack E-Commerce

Classic and unique handcrafted wooden furniture. Made to order, built to last.

---

## Project Structure

```
randere/
├── frontend/          # React + Vite (port 5173)
└── backend/           # Node.js + Express (port 5000)
```

---

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

API runs at: `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

The Vite dev server proxies `/api` requests to the backend automatically.

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, featured products, categories, brand story |
| `/shop` | Shop — filterable product grid with search and sort |
| `/product/:slug` | Product Detail — images, specs, add to cart, WhatsApp inquiry |
| `/cart` | Cart — order summary + inquiry form |
| `/about` | Our Craft — brand story, materials, process |
| `/contact` | Contact — inquiry form + custom order info |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | All products (supports ?category, ?featured, ?new, ?search, ?sort) |
| GET | `/api/products/categories` | Category list with counts |
| GET | `/api/products/:slug` | Single product + related |
| POST | `/api/orders` | Submit an inquiry/order |
| GET | `/api/orders` | List all orders (admin) |
| GET | `/api/health` | Health check |

---

## Adding Products

Edit `backend/data/products.json` — each product follows this shape:

```json
{
  "id": "rnd-001",
  "name": "Product Name",
  "slug": "product-slug",
  "category": "chairs",
  "price": 25000,
  "material": "Solid Oak",
  "finish": "Natural",
  "dimensions": { "width": 70, "depth": 75, "height": 80, "unit": "cm" },
  "description": "...",
  "features": ["Feature 1", "Feature 2"],
  "lead_time": "4–6 weeks",
  "in_stock": true,
  "featured": false,
  "new": true,
  "images": ["images/product.jpg"],
  "room": "Living Room",
  "tags": ["chair", "oak"]
}
```

---

## Adding Images

Place product images in `frontend/public/images/`:
- `images/product-name-1.jpg` — product on white/neutral background
- `images/product-name-2.jpg` — lifestyle/in-room shot

Reference them in `products.json` as `"images/product-name-1.jpg"`.

---

## Deployment

**Frontend** → Netlify or Vercel (drag and drop `frontend/dist` after `npm run build`)

**Backend** → Railway (connect repo, set start command to `node server.js`)

Set `FRONTEND_URL` env variable on Railway to your Netlify/Vercel URL.

---

## Contact & Inquiry Flow

Orders are saved to `backend/data/orders.json`. Each inquiry contains:
- Customer name, email, phone
- Cart items with quantities and prices
- Any additional notes
- Timestamp and order ID

WhatsApp pre-fills a message to `+254110563865` with the product details.
Email inquiries go to `jerryrowlins24@gmail.com`.

---

## Colour Palette

| Variable | Hex | Use |
|----------|-----|-----|
| `--ivory` | `#F8F4EF` | Main background |
| `--cream` | `#EDE5D3` | Section backgrounds, cards |
| `--teal` | `#1F4045` | Primary dark, headers, CTAs |
| `--sage` | `#7F9492` | Labels, secondary text |
| `--sand` | `#D0AE8A` | Accents, warm highlights |
| `--oak` | `#C4956A` | Wood accent |

---

Built with React + Vite + Node.js + Express.
