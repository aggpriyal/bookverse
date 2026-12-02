
import { useState } from 'react';
import { useCart } from '../context/CartContext';

function BookCard({ book }) {
  const { cart, addToCart } = useCart();
  const [message, setMessage] = useState('');

  const isInCart = cart.some(
    item => String(item.id) === String(book.id)
  );

  function handleAddToCart() {
    const success = addToCart(book);

    if (!success) {
      setMessage('Please sign in to continue.');
    } else {
      setMessage('');
    }
  }

  return (
    <article className="book-card">

      <div className="book-cover">
        {book.image ? (
          <img src={book.image} alt={book.title} />
        ) : (
          <span>No cover available</span>
        )}
      </div>

      <h2>{book.title}</h2>

      <p>{book.author}</p>

      <h3>₹{book.price}</h3>

      <button
        onClick={handleAddToCart}
        disabled={isInCart}
        className={isInCart ? 'added-button' : ''}
      >
        {isInCart ? 'ADDED ✓' : 'ADD TO CART'}
      </button>

      {message && (
        <p className="card-message">{message}</p>
      )}

    </article>
  );
}

export default BookCard;
