const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

// GET /api/products — with optional filters
router.get('/', (req, res) => {
  let result = [...products];
  const { category, featured, new: isNew, search, sort, min_price, max_price } = req.query;

  if (category) result = result.filter(p => p.category === category);
  if (featured === 'true') result = result.filter(p => p.featured);
  if (isNew === 'true') result = result.filter(p => p.new);
  if (min_price) result = result.filter(p => p.price >= Number(min_price));
  if (max_price) result = result.filter(p => p.price <= Number(max_price));

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q))
    );
  }

  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'newest') result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));

  res.json({
    count: result.length,
    products: result
  });
});

// GET /api/products/categories
router.get('/categories', (req, res) => {
  const cats = [...new Set(products.map(p => p.category))];
  const counts = cats.map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length
  }));
  res.json(counts);
});

// GET /api/products/:slug
router.get('/:slug', (req, res) => {
  const product = products.find(p => p.slug === req.params.slug || p.id === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  // Related products: same category, exclude self
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  res.json({ product, related });
});

module.exports = router;
