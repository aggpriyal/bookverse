import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');

  const navigate = useNavigate();
  const { cart } = useCart();

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await api.get('/books');

        const formattedBooks = response.data.map(book => ({
          ...book,
          id: book._id,
          image: book.image
            ? book.image.startsWith('http')
              ? book.image
              : `http://localhost:3000${book.image}`
            : ''
        }));

        setBooks(formattedBooks);
      } catch (err) {
        console.error(err);
        setError('Unable to load books.');
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  // Get unique genres and languages from the database
  const genres = useMemo(() => {
    return [...new Set(
      books.map(book => book.genre).filter(Boolean)
    )].sort();
  }, [books]);

  const languages = useMemo(() => {
    return [...new Set(
      books.map(book => book.language).filter(Boolean)
    )].sort();
  }, [books]);

  // Apply both filters together
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const genreMatches =
        selectedGenre === 'all' ||
        book.genre?.toLowerCase() === selectedGenre.toLowerCase();

      const languageMatches =
        selectedLanguage === 'all' ||
        book.language?.toLowerCase() === selectedLanguage.toLowerCase();

      return genreMatches && languageMatches;
    });
  }, [books, selectedGenre, selectedLanguage]);

  // Total number of books in the cart
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function formatLabel(value) {
    return value
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  return (
    <main className="books-page">

      {/* FILTER BAR */}
      <section className="explore-filter-bar">
        <span className="browse-label">BROWSE BY</span>

        <div className="explore-filter-controls">

          <select
            value={selectedGenre}
            onChange={event => setSelectedGenre(event.target.value)}
            aria-label="Filter by genre"
          >
            <option value="all">ALL GENRES</option>

            {genres.map(genre => (
              <option key={genre} value={genre}>
                {formatLabel(genre)}
              </option>
            ))}
          </select>

          <select
            value={selectedLanguage}
            onChange={event => setSelectedLanguage(event.target.value)}
            aria-label="Filter by language"
          >
            <option value="all">ALL LANGUAGES</option>

            {languages.map(language => (
              <option key={language} value={language}>
                {formatLabel(language)}
              </option>
            ))}
          </select>

          <button
            className="proceed-cart-button"
            onClick={() => navigate('/cart')}
            disabled={cartCount === 0}
          >
            PROCEED TO CART
            {cartCount > 0 && <span>{cartCount}</span>}
            ↗
          </button>

        </div>
      </section>

      {/* COLLECTION */}
      <section className="popular-section">

        <div className="popular-top">

          <div className="popular-title">

            <div className="section-kicker">
              <span></span>
              <p>THE BOOKVERSE COLLECTION</p>
            </div>

            <h1>
              Popular <i>Reads.</i>
            </h1>

            <p className="popular-description">
              Six stories. Six different worlds.
              One place to discover them.
            </p>

          </div>

          <div className="collection-meta">
            <div className="collection-number">
              {String(filteredBooks.length).padStart(2, '0')}
            </div>

            <div className="collection-meta-text">
              <span>CURATED COLLECTION</span>
              <p>
                BOOKS WORTH
                <br />
                KEEPING
              </p>
            </div>
          </div>

        </div>

        <div className="collection-line">
          <span>
            01 — {String(filteredBooks.length).padStart(2, '0')}
          </span>
          <div></div>
          <span>EXPLORE</span>
        </div>

        {loading && <p>Loading books...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          filteredBooks.length > 0 ? (
            <div id="book-container">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="no-books-found">
              <h2>No books found.</h2>
              <p>Try selecting a different genre or language.</p>

              <button
                onClick={() => {
                  setSelectedGenre('all');
                  setSelectedLanguage('all');
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          )
        )}

      </section>
    </main>
  );
}

export default Books;
