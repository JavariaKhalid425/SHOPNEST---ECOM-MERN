import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user?.token) return;
    fetch('/api/orders', { headers: { Authorization: `Bearer ${user.token}` } })
      .then((res) => res.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, [user]);

  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders(orders.map((o) => (o._id === id ? { ...o, status } : o)));
    }
  };

  const cell = { padding: '14px', textAlign: 'left' };

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px' }}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Manage Orders</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#a1a1aa', fontSize: '0.9rem' }}>
              {['ORDER ID', 'USER', 'TOTAL', 'DATE', 'STATUS'].map((h) => (
                <th key={h} style={cell}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={cell}>{order._id.slice(0, 8)}...</td>
                <td style={cell}>{order.userId?.name || order.user?.name || 'Deleted User'}</td>
                <td style={cell}>${order.totalAmount.toFixed(2)}</td>
                <td style={cell}>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td style={cell}>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    style={{ background: '#09090b', color: '#fff', padding: '6px 10px', border: '1px solid #27272a', borderRadius: '6px' }}
                  >
                    {['Pending', 'Shipped', 'Delivered'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
