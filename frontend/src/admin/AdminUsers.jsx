import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminUsers = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!user?.token) return;
    fetch('/api/auth/users', { headers: { Authorization: `Bearer ${user.token}` } })
      .then((res) => res.json())
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, [user]);

  const cell = { padding: '14px', textAlign: 'left' };

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '30px', background: '#18181b', borderRadius: '12px' }}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>User Directory</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#a1a1aa', fontSize: '0.9rem' }}>
              {['ID', 'NAME', 'EMAIL', 'ROLE', 'JOINED'].map((h) => (
                <th key={h} style={cell}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={cell}>{u._id.slice(0, 8)}...</td>
                <td style={cell}>{u.name}</td>
                <td style={cell}>{u.email}</td>
                <td style={cell}>
                  <span style={{
                    background: u.role === 'admin' ? 'rgba(234,88,12,0.2)' : 'rgba(16,185,129,0.2)',
                    color: u.role === 'admin' ? '#f97316' : '#10b981',
                    padding: '4px 10px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold'
                  }}>
                    {u.role.toUpperCase()}
                  </span>
                </td>
                <td style={cell}>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
