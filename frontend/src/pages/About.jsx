import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '50px 20px' }}>
      {/* Top Header Section */}
      <div style={{
        textAlign: 'center',
        background: 'radial-gradient(circle at top, rgba(249, 115, 22, 0.15), #121215 70%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        padding: '60px 30px',
        marginBottom: '50px'
      }}>
        <span style={{
          background: 'rgba(249, 115, 22, 0.15)',
          color: '#fb923c',
          padding: '6px 14px',
          borderRadius: '50px',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>
          Our Story
        </span>
        <h1 style={{ fontSize: '2.8rem', marginTop: '15px', marginBottom: '15px' }}>
          Redefining Luxury Timepieces at <span style={{ color: '#f97316' }}>ShopNest.</span>
        </h1>
        <p style={{ color: '#a1a1aa', maxWidth: '650px', margin: '0 auto', lineHeight: '1.7', fontSize: '1.05rem' }}>
          We started ShopNest with a simple mission: to bring timeless luxury watches, precision chronographs, and next-gen smartwatches directly to your wrist with unbeatable quality and trust.
        </p>
      </div>

      {/* 3 Feature Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <div style={{
          background: '#121215',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '30px'
        }}>
          <h3 style={{ color: '#f97316', marginBottom: '10px' }}>🚀 Fast & Insured Delivery</h3>
          <p style={{ color: '#a1a1aa', lineHeight: '1.6', fontSize: '0.95rem' }}>
            We partner with trusted courier networks to ensure your timepieces reach you safely and on time.
          </p>
        </div>

        <div style={{
          background: '#121215',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '30px'
        }}>
          <h3 style={{ color: '#f97316', marginBottom: '10px' }}>🛡️ 100% Authentic Watches</h3>
          <p style={{ color: '#a1a1aa', lineHeight: '1.6', fontSize: '0.95rem' }}>
            Every timepiece on ShopNest goes through strict quality checks and comes with an official 2-year warranty.
          </p>
        </div>

        <div style={{
          background: '#121215',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '30px'
        }}>
          <h3 style={{ color: '#f97316', marginBottom: '10px' }}>💬 24/7 Concierge Support</h3>
          <p style={{ color: '#a1a1aa', lineHeight: '1.6', fontSize: '0.95rem' }}>
            Have a question about a watch or order? Our dedicated support team is always ready to assist you.
          </p>
        </div>
      </div>

      {/* Founder / Creator Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1), #121215)',
        border: '1px solid rgba(249, 115, 22, 0.25)',
        borderRadius: '16px',
        padding: '35px 25px',
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <span style={{ color: '#fb923c', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Meet the Creator
        </span>
        <h3 style={{ marginTop: '8px', marginBottom: '10px', color: '#ffffff', fontSize: '1.5rem' }}>
          Founded & Developed by Javaria
        </h3>
        <p style={{ color: '#a1a1aa', maxWidth: '620px', margin: '0 auto', lineHeight: '1.6', fontSize: '0.95rem' }}>
          ShopNest was crafted with a passion for timeless watch design and modern full-stack web engineering—combining luxury aesthetics with a seamless shopping experience.
        </p>
      </div>

      {/* Bottom Call-to-Action */}
      <div style={{
        textAlign: 'center',
        background: '#121215',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '40px 20px'
      }}>
        <h3 style={{ marginBottom: '10px' }}>Ready to explore our watch collection?</h3>
        <p style={{ color: '#a1a1aa', marginBottom: '25px' }}>
          Browse hundreds of handpicked timepieces curated just for you.
        </p>
        <Link to="/shop" className="btn">Explore Watches →</Link>
      </div>
    </div>
  );
};

export default About;
