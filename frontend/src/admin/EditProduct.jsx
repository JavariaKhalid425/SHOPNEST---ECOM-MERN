import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';

const EditProduct = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: '', stock: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then(({ name, description, price, category, stock }) =>
        setFormData({ name, description, price, category, stock })
      )
      .catch(console.error);
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (image) data.append('image', image);

    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${user.token}` },
      body: data,
    });
    setLoading(false);
    if (res.ok) {
      alert('Product updated successfully!');
      navigate('/admin/products');
    }
  };

  const inputStyle = { padding: '12px', background: '#09090b', border: '1px solid #27272a', borderRadius: '6px', color: '#fff' };

  return (
    <div style={{ maxWidth: '550px', margin: '40px auto', background: '#18181b', padding: '35px', borderRadius: '12px' }}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Edit Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} style={inputStyle} required />
        <textarea name="description" placeholder="Description" rows="3" value={formData.description} onChange={handleChange} style={inputStyle} required />
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} style={inputStyle} required />
        <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} style={inputStyle} required />
        <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={handleChange} style={inputStyle} required />

        <div style={{ padding: '12px', border: '1px dashed #f97316', borderRadius: '8px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#a1a1aa' }}>Replace Image (Optional)</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} style={{ color: '#fff' }} />
        </div>

        <button type="submit" disabled={loading} className="btn">
          {loading ? 'Updating...' : 'Update Product'}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
