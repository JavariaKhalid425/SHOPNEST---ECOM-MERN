import React from 'react';
import { Link } from 'react-router-dom';

const Disclaimer = () => {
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
          Legal Notice
        </span>
        <h1 style={{ fontSize: '2.5rem', marginTop: '15px', marginBottom: '10px' }}>
          Website <span style={{ color: '#f97316' }}>Disclaimer</span>
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '0.95rem' }}>
          Last Updated: December 2026
        </p>
      </div>

      {/* Sections */}
      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>1. General Information</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          All information, product descriptions, and prices displayed on ShopNest are provided in good faith for general shopping purposes only. While we strive to keep details accurate, we make no warranties regarding completeness or reliability.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>2. Product Images & Colors</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          Product photos shown on our platform are for illustration purposes. Actual colors, packaging, or minor specifications may vary slightly depending on your screen settings and manufacturer updates.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ color: '#f97316', marginBottom: '10px' }}>3. External Links</h3>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7', fontSize: '0.95rem' }}>
          ShopNest may occasionally contain links to third-party services or payment gateways. We do not control or take responsibility for the content or privacy practices of external websites.
        </p>
      </div>

      {/* Back Button */}
      <div style={{ textAlign: 'center', marginTop: '35px' }}>
        <Link to="/" className="btn">← Back to Home</Link>
      </div>
    </div>
  );
};

export default Disclaimer;
