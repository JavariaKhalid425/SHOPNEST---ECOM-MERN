import React from 'react';
import { Link } from 'react-router-dom';

const ReturnPolicy = () => {
  const sectionStyle = {
    background: '#121215',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '16px',
    padding: '25px 30px',
    marginBottom: '20px'
  };

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto', padding: '50px 20px' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        background: 'radial-gradient(circle at top, rgba(249, 115, 22, 0.15), #121215 70%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        padding: '45px 25px',
        marginBottom: '35px'
      }}>
        <span style={{
          background: 'rgba(249, 115, 22, 0.15)',
          color: '#fb923c',
          padding: '6px 14px',
          borderRadius: '50px',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>
          Customer Care
        </span>
        <h1 style={{ fontSize: '2.5rem', marginTop: '15px', marginBottom: '10px' }}>
          Return & <span style={{ color: '#f97316' }}>Refund Policy</span>
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '0.95rem' }}>
          Hassle-free 7-day returns on all eligible orders.
        </p>
      </div>

      {/* Policy Sections */}
      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>1. 7-Day Return Window</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          You can request a return or exchange within 7 days of receiving your order. To be eligible, the item must be unused, in the same condition that you received it, and in its original packaging with all tags intact.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>2. Non-Returnable Items</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          Certain items such as personal care products, clearance sale items, and gift cards cannot be returned once opened or used, unless they arrive damaged or defective.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>3. Refund Process</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          Once we receive and inspect your returned item, we will notify you via email. Approved refunds are processed within 3 to 5 business days back to your original payment method.
        </p>
      </div>

      {/* Back Button */}
      <div style={{ textAlign: 'center', marginTop: '35px' }}>
        <Link to="/shop" className="btn">Continue Shopping →</Link>
      </div>
    </div>
  );
};

export default ReturnPolicy;
