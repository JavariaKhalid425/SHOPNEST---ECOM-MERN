import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => (
  <div style={{
    maxWidth: '600px',
    margin: '60px auto',
    padding: '50px 30px',
    background: '#18181b',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}></div>
    <h2 style={{ fontSize: '2.3rem', marginBottom: '15px', color: '#10b981' }}>Order Confirmed!</h2>
    <p style={{ color: '#a1a1aa', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '35px' }}>
      Thank you for choosing ShopNest. Your payment has been received and your timepiece is being prepared for insured dispatch.
    </p>
    <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
      <Link to="/shop" className="btn">Explore More Watches</Link>
      <Link to="/profile" className="btn" style={{ background: '#3f3f46' }}>View My Orders</Link>
    </div>
  </div>
);

export default OrderSuccess;
