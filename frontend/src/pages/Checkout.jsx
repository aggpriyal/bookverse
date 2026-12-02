import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('currentUser')) || {};
  } catch {
    return {};
  }
}

function Checkout() {
  const { cart, total, clearCart } = useCart();

  const currentUser = getCurrentUser();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    name: currentUser.name || '',
    email: currentUser.email || '',
    address: '',
    pincode: '',
    paymentMethod: ''
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage('');
    setOrderId('');

    if (!token) {
      setMessage('Please sign in before placing your order.');
      setMessageType('error');
      return;
    }

    if (cart.length === 0) {
      setMessage('Your cart is empty. Please add some books first.');
      setMessageType('error');
      return;
    }

    if (!/^[0-9]{6}$/.test(formData.pincode)) {
      setMessage('Please enter a valid 6-digit PIN code.');
      setMessageType('error');
      return;
    }

    const orderData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      pincode: formData.pincode,
      paymentMethod: formData.paymentMethod,
      items: cart.map(item => ({
        bookId: item.id,
        quantity: item.quantity
      }))
    };

    try {
      setLoading(true);
      setMessage('Placing your order...');
      setMessageType('info');

      const response = await api.post('/orders', orderData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const newOrderId = response.data.order?._id;

      clearCart();

      setOrderId(newOrderId || '');
      setMessage(
        newOrderId
          ? `Your order has been placed successfully! Order ID: ${newOrderId}`
          : 'Your order has been placed successfully!'
      );
      setMessageType('success');

    } catch (error) {
      console.error('Checkout error:', error);

      setMessage(
        error.response?.data?.message ||
        'Could not place your order. Please try again.'
      );
      setMessageType('error');

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="checkout-page">
      <section className="checkout-container">

        <div className="checkout-heading">
          <span>BOOKVERSE CHECKOUT</span>

          <h1>
            Complete your <i>order.</i>
          </h1>

          <p>
            Just a few details and your books will be on their way.
          </p>
        </div>

        {message && (
          <div className={`checkout-message ${messageType}`}>
            <p>{message}</p>

            {messageType === 'success' && (
              <Link to="/orders">
                VIEW MY ORDERS ↗
              </Link>
            )}
          </div>
        )}

        <div className="checkout-content">

          {/* DELIVERY DETAILS */}

          <div className="checkout-form-box">

            <h2>Delivery Details</h2>

            <form onSubmit={handleSubmit}>

              <div className="checkout-input">
                <label htmlFor="checkout-name">FULL NAME</label>

                <input
                  type="text"
                  id="checkout-name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-input">
                <label htmlFor="checkout-email">EMAIL</label>

                <input
                  type="email"
                  id="checkout-email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-input">
                <label htmlFor="checkout-address">ADDRESS</label>

                <textarea
                  id="checkout-address"
                  name="address"
                  placeholder="Your complete address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-input">
                <label htmlFor="checkout-pincode">PIN CODE</label>

                <input
                  type="text"
                  id="checkout-pincode"
                  name="pincode"
                  placeholder="6 digit PIN code"
                  value={formData.pincode}
                  onChange={handleChange}
                  maxLength={6}
                  inputMode="numeric"
                  required
                />
              </div>

              <div className="checkout-input">
                <label htmlFor="payment-method">PAYMENT METHOD</label>

                <select
                  id="payment-method"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select payment method</option>
                  <option value="cod">Cash on Delivery</option>
                  <option value="upi">UPI</option>
                  <option value="card">Credit / Debit Card</option>
                </select>
              </div>

              <button
                type="submit"
                className="checkout-button"
                disabled={loading || cart.length === 0 || !!orderId}
              >
                {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
                <span>↗</span>
              </button>

            </form>

          </div>

          {/* ORDER SUMMARY */}

          <div className="checkout-summary">

            <span>ORDER SUMMARY</span>

            <h2>
              Your <i>books.</i>
            </h2>

            <div className="checkout-items">

              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map(item => (
                  <div className="checkout-item" key={item.id}>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.author}</p>
                    </div>

                    <span>
                      ₹{item.price} × {item.quantity}
                    </span>
                  </div>
                ))
              )}

            </div>

            <div className="checkout-total">
              <span>TOTAL</span>

              <strong>₹{total}</strong>
            </div>

            <Link to="/cart" className="continue-shopping">
              BACK TO CART
            </Link>

          </div>

        </div>

      </section>
    </main>
  );
}

export default Checkout;
