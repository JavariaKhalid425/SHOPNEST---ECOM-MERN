import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    fetch('/api/analytics', { headers: { Authorization: `Bearer ${user.token}` } })
      .then((res) => {
        if (res.status === 401) navigate('/login');
        return res.ok ? res.json() : { totalOrders: 0, totalProducts: 0, totalUsers: 0, totalRevenue: 0 };
      })
      .then(setStats)
      .catch(console.error);
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return <Navigate to="/" />;

  const metrics = stats ? [
    { label: 'Total Orders', value: stats.totalOrders || 0 },
    { label: 'Total Products', value: stats.totalProducts || 0 },
    { label: 'Total Users', value: stats.totalUsers || 0 },
    { label: 'Total Revenue', value: `$${(stats.totalRevenue || 0).toFixed(2)}` },
  ] : [];

  const controls = [
    { label: '+ Add Product', path: '/admin/add-product', primary: true },
    { label: 'Manage Products', path: '/admin/products' },
    { label: 'Manage Orders', path: '/admin/orders' },
    { label: 'Users Directory', path: '/admin/users' },
  ];

  const cardStyle = { padding: '25px', background: '#18181b', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.06)' };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '5px' }}>
        <img src="/ShopNest-logo.png" alt="Logo" style={{ height: '38px', borderRadius: '8px' }} />
        <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
      </div>
      <p style={{ color: '#a1a1aa', marginBottom: '30px' }}>Welcome back, <span style={{ color: '#fff' }}>{user.name}</span></p>

      {stats ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          {metrics.map((m) => (
            <div key={m.label} style={cardStyle}>
              <h4 style={{ color: '#a1a1aa', marginBottom: '8px' }}>{m.label}</h4>
              <div style={{ fontSize: '2.3rem', fontWeight: '700', color: '#f97316' }}>{m.value}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', margin: '50px 0', color: '#f97316' }}>Loading metrics...</div>
      )}

      <div style={{ marginTop: '35px', padding: '25px', background: '#18181b', borderRadius: '12px' }}>
        <h3 style={{ marginBottom: '20px', color: '#f97316' }}>Administrative Controls</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          {controls.map((btn) => (
            <button
              key={btn.path}
              className="btn"
              onClick={() => navigate(btn.path)}
              style={btn.primary ? {} : { background: '#3f3f46' }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
