import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: '', stock: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== 'admin') return <Navigate to="/" />;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return alert('Please select an image');

    setLoading(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    data.append('image', image);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { Authorization: `Bearer ${user.token}` },
        body: data,
      });
      const result = await res.json();

      if (res.ok) {
        alert('Product created successfully!');
        navigate('/shop');
      } else {
        alert(result.message || 'Error creating product');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { padding: '12px', background: '#09090b', border: '1px solid #27272a', borderRadius: '6px', color: '#fff' };

  return (
    <div style={{ maxWidth: '550px', margin: '40px auto', background: '#18181b', padding: '35px', borderRadius: '12px' }}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input name="name" placeholder="Product Name" onChange={handleChange} style={inputStyle} required />
        <textarea name="description" placeholder="Description" rows="3" onChange={handleChange} style={inputStyle} required />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} style={inputStyle} required />
        <input name="category" placeholder="Category (e.g. Luxury, Smartwatches)" onChange={handleChange} style={inputStyle} required />
        <input name="stock" type="number" placeholder="Stock Quantity" onChange={handleChange} style={inputStyle} required />

        <div style={{ padding: '12px', border: '1px dashed #f97316', borderRadius: '8px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa' }}>Upload Watch Image</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} style={{ color: '#fff' }} required />
        </div>

        <button type="submit" disabled={loading} className="btn">
          {loading ? 'Uploading...' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
