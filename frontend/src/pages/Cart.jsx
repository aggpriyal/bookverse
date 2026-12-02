import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const {
    cart,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();
  
  const [showClearConfirmation, setShowClearConfirmation] = useState(false);
  
  return (
    <main className="cart-page">
      <section className="cart-section">

        {/* CART HEADER */}

        <div className="cart-top">
          <div className="cart-title">

            <div className="section-kicker">
              <span></span>
              <p>YOUR BOOKVERSE SELECTION</p>
            </div>

            <h1>
              Your <i>Cart.</i>
            </h1>

            <p className="cart-description">
              The stories you've chosen to keep.
            </p>

          </div>

          <div className="cart-count">
            <span>
              {String(cart.length).padStart(2, '0')}
            </span>
            <p>SELECTED BOOKS</p>
          </div>
        </div>

        {/* DECORATIVE LINE */}

        <div className="cart-line">
          <span>01 — {String(cart.length).padStart(2, '0')}</span>
          <div></div>
          <span>YOUR COLLECTION</span>
        </div>

        {cart.length === 0 ? (

          <div className="cart-empty">
            <h2>Your cart is empty.</h2>

            <p>
              Your next favourite story is waiting to be discovered.
            </p>

            <Link to="/books" className="continue-shopping">
              EXPLORE BOOKS ↗
            </Link>
          </div>

        ) : (

          <>
            {/* CART ITEMS */}

            <div className="cart-content">

              <div className="cart-items">

                {cart.map(item => (

                  <article className="cart-item" key={item.id}>

                    <div className="cart-item-info">

                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="cart-book-image"
                        />
                      )}

                      <h3>{item.title}</h3>

                      <p>{item.author}</p>

                      <span>₹{item.price}</span>

                    </div>

                    <div className="cart-item-actions">

                      <div className="quantity-controls">

                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                      </div>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        REMOVE
                      </button>

                    </div>

                  </article>

                ))}

              </div>

              {/* ORDER SUMMARY */}

              <aside className="cart-summary">

                <span>YOUR ORDER</span>

                <h2>Summary.</h2>

                <div className="summary-row">
                  <span>Books</span>

                  <span>
                    {cart.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div className="summary-row">
                  <span>Delivery</span>
                  <span>FREE</span>
                </div>

                <div className="summary-total">
                  <span>TOTAL</span>
                  <strong>₹{total}</strong>
                </div>

                <Link
                  to="/checkout"
                  className="checkout-link"
                >
                  PROCEED TO CHECKOUT ↗
                </Link>

                <Link
                  to="/books"
                  className="continue-shopping"
                >
                  CONTINUE EXPLORING
                </Link>

              </aside>

            </div>

            {/* CLEAR CART */}

            <div className="clear-cart-area">
            <button
                className="clear-cart-button"
                onClick={() => setShowClearConfirmation(true)}
            >
                CLEAR YOUR CART
            </button>

            {showClearConfirmation && (
                <div className="clear-confirmation">
                <p>Are you sure you want to clear your cart?</p>

                <button onClick={clearCart}>
                    YES, CLEAR
                </button>

                <button onClick={() => setShowClearConfirmation(false)}>
                    CANCEL
                </button>
                </div>
            )}
            </div>

          </>

        )}

      </section>
    </main>
  );
}

export default Cart;
