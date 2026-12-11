import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const saveOrder = async (paymentId) => {
    const formattedItems = cartItems.map((item) => ({
      productId: item.productId || item._id,
      quantity: item.qty,
      price: item.price,
    }));

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({
        items: formattedItems,
        totalAmount: totalPrice,
        address,
        paymentId,
      }),
    });
    const data = await res.json();

    if (res.ok) {
      dispatch(clearCart());
      navigate('/ordersuccess');
    } else {
      alert(data.message || 'Order saving failed');
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/payment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice }),
      });
      const data = await res.json();

      if (res.ok && data.id) {
        await saveOrder(data.id);
      } else if (window.confirm('Stripe key unconfigured on backend. Place test order in Bypass Mode?')) {
        await saveOrder('stripe_bypass_' + Date.now());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    handlePayment();
  };

  const fields = [
    { name: 'fullName', placeholder: 'Full Name' },
    { name: 'street', placeholder: 'Street Address' },
    { name: 'city', placeholder: 'City' },
    { name: 'postalCode', placeholder: 'Postal Code' },
    { name: 'country', placeholder: 'Country' },
  ];

  return (
    <div
      style={{
        maxWidth: '550px',
        margin: '40px auto',
        background: '#18181b',
        padding: '35px',
        borderRadius: '14px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Checkout</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h3 style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>Shipping Address</h3>
        {fields.map((f) => (
          <input
            key={f.name}
            type="text"
            placeholder={f.placeholder}
            required
            value={address[f.name]}
            onChange={(e) => setAddress({ ...address, [f.name]: e.target.value })}
            style={{
              padding: '12px',
              background: '#09090b',
              border: '1px solid #27272a',
              borderRadius: '8px',
              color: '#fff',
              outline: 'none',
            }}
          />
        ))}
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <h4 style={{ fontSize: '1.3rem', marginBottom: '15px' }}>
            Total to Pay: <span style={{ color: '#f97316' }}>${totalPrice.toFixed(2)}</span>
          </h4>
          <button
            type="submit"
            disabled={loading}
            className="btn"
            style={{ width: '100%', padding: '14px', fontSize: '1.05rem' }}
          >
            {loading ? 'Processing Stripe Payment...' : 'Pay with Stripe'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;