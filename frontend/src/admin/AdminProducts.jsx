import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AdminProducts = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this watch?')) return;

    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${user.token}` },
    });
    if (res.ok) {
      setProducts(products.filter((p) => p._id !== id));
    }
  };

  const cell = { padding: '14px', textAlign: 'left' };
  const btn = { color: '#fff', padding: '6px 12px', borderRadius: '5px', border: 'none', cursor: 'pointer', fontSize: '0.9rem' };

  return (
    <div style={{ maxWidth: '1150px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#f97316' }}>Manage Products</h2>
        <Link to="/admin/add-product" className="btn">+ Add Product</Link>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#a1a1aa', fontSize: '0.9rem' }}>
              {['ID', 'NAME', 'PRICE', 'CATEGORY', 'STOCK', 'ACTIONS'].map((h) => (
                <th key={h} style={cell}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={cell}>{product._id.slice(0, 8)}...</td>
                <td style={cell}>{product.name}</td>
                <td style={cell}>${product.price.toFixed(2)}</td>
                <td style={cell}>{product.category}</td>
                <td style={cell}>{product.stock}</td>
                <td style={cell}>
                  <Link to={`/admin/edit-product/${product._id}`} style={{ ...btn, background: '#3b82f6', marginRight: '8px' }}>Edit</Link>
                  <button onClick={() => handleDelete(product._id)} style={{ ...btn, background: '#ef4444' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
