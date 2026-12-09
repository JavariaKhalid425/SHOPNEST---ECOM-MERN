import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link, Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.token) return;

    fetch('/api/orders/myorders', { headers: { Authorization: `Bearer ${user.token}` } })
      .then((res) => {
        if (res.status === 401) {
          logout();
          navigate('/login');
        }
        return res.ok ? res.json() : [];
      })
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, logout, navigate]);

  if (!user) return <Navigate to="/login" />;

  const statusColors = { Delivered: '#10b981', Shipped: '#3b82f6', Pending: '#f59e0b' };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '25px', marginBottom: '25px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>My Profile</h2>
          <p style={{ color: '#a1a1aa', marginBottom: '5px' }}><strong>Name:</strong> {user.name}</p>
          <p style={{ color: '#a1a1aa', marginBottom: '12px' }}><strong>Email:</strong> {user.email}</p>
          <span style={{ background: 'rgba(249,115,22,0.12)', color: '#f97316', padding: '5px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>
            Account Type: {(user.role || 'user').toUpperCase()}
          </span>
        </div>
        <button onClick={() => { logout(); navigate('/login'); }} className="btn" style={{ background: '#ef4444' }}>
          Logout
        </button>
      </div>

      <h3 style={{ color: '#f97316', marginBottom: '18px' }}>Order History</h3>
      {loading ? (
        <p style={{ color: '#a1a1aa' }}>Fetching your orders...</p>
      ) : orders.length === 0 ? (
        <div style={{ background: '#09090b', padding: '30px', borderRadius: '10px', textAlign: 'center', border: '1px solid #27272a' }}>
          <p style={{ color: '#a1a1aa', marginBottom: '15px' }}>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn">Explore Watches</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {orders.map((order) => {
            const color = statusColors[order.status] || '#f59e0b';
            return (
              <div key={order._id} style={{ background: '#09090b', padding: '20px', borderRadius: '12px', border: '1px solid #27272a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                  <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '4px' }}>Order ID: <span style={{ color: '#fff' }}>{order._id}</span></p>
                  <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '4px' }}>Placed On: <span style={{ color: '#fff' }}>{new Date(order.createdAt).toLocaleDateString()}</span></p>
                  <p style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Total: <strong style={{ color: '#10b981' }}>${order.totalAmount.toFixed(2)}</strong></p>
                </div>
                <span style={{ background: `${color}1A`, color, padding: '7px 16px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                  {order.status}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Profile;
