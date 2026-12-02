import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import api from './services/api';
import Books from './pages/Books';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Quiz from './pages/Quiz';

function Navbar({ onLoginClick }) {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser'));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    function updateUser() {
      try {
        setCurrentUser(
          JSON.parse(localStorage.getItem('currentUser'))
        );
      } catch {
        setCurrentUser(null);
      }
    }

    window.addEventListener('auth-changed', updateUser);

    return () => {
      window.removeEventListener('auth-changed', updateUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');

    setCurrentUser(null);
    window.dispatchEvent(new Event('auth-changed'));
    navigate('/');
  }

  return (
    <nav className="navbar">

      <NavLink to="/" className="brand">
        <div className="brand-symbol">B</div>

        <div>
          <strong>BOOKVERSE</strong>
          <small>STORIES BEYOND PAGES</small>
        </div>
      </NavLink>

      <div className="nav-center">

        <NavLink to="/" end
          className={({ isActive }) => isActive ? 'nav-active' : ''}>
          HOME
        </NavLink>

        <NavLink to="/books"
          className={({ isActive }) => isActive ? 'nav-active' : ''}>
          EXPLORE
        </NavLink>

        <NavLink to="/cart"
          className={({ isActive }) => isActive ? 'nav-active' : ''}>
          CART
        </NavLink>

        <NavLink to="/orders"
          className={({ isActive }) => isActive ? 'nav-active' : ''}>
          MY ORDERS
        </NavLink>

      </div>

      <div className="nav-right">

        {currentUser ? (
          <>
            <span id="user-area">
              Hi, {currentUser.name}
            </span>

            <button className="login-button" onClick={handleLogout}>
              LOGOUT
            </button>
          </>
        ) : (
          <button
            className="login-button"
            onClick={onLoginClick}
          >
            SIGN IN
          </button>
        )}

      </div>

    </nav>
  );
}


function Wishlist() {
  return <h1>My Wishlist</h1>;
}

function Footer() {
  return (
    <footer>
      <div className="footer-word">
        BOOKVERSE
      </div>

      <div className="footer-info">
        <span>© 2026 BOOKVERSE</span>
        <span>STORIES BEYOND PAGES</span>
        <span>MADE FOR READERS</span>
      </div>
    </footer>
  );
}

function App() {
  const [authOpen, setAuthOpen] = useState(false);
  return (
    <>
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <Login isOpen={authOpen} onClose={() => setAuthOpen(false)}/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
