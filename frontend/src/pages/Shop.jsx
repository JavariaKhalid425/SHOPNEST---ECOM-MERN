import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';
import '../styles/home.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'Luxury', 'Smartwatches', 'Women', 'Classic', 'Minimalist'];
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || p.category === category)
  );

  return (
    <div style={{ maxWidth: '1250px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0 }}>All Watches</h2>
        <input
          type="text"
          placeholder="Search luxury watches..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '12px 16px', width: '280px', background: '#18181b', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', color: '#fff', outline: 'none' }}
        />
      </div>

      {/* Category Filter Buttons */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className="btn"
            style={{
              padding: '8px 18px',
              fontSize: '0.9rem',
              background: category === cat ? '#f97316' : '#18181b',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: 'none'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: '#f97316', margin: '60px 0' }}>Loading watches...</div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
