import { useState } from 'react';
import api from '../services/api';

function Login({ isOpen, onClose }) {
  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function switchMode() {
    setIsSignup(prev => !prev);
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage('');

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (isSignup) {
      if (
        !email.includes('@') ||
        (!email.endsWith('.com') && !email.endsWith('.in'))
      ) {
        setMessage('Please enter a valid email ending in .com or .in.');
        setMessageType('error');
        return;
      }

      if (password.length < 6) {
        setMessage('Password must be at least 6 characters.');
        setMessageType('error');
        return;
      }

      if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        setMessage('Password must contain both letters and numbers.');
        setMessageType('error');
        return;
      }
    }

    try {
      setLoading(true);

      if (isSignup) {
        const response = await api.post('/auth/signup', {
          name: formData.name.trim(),
          email,
          password
        });

        setMessage(
          response.data.message ||
          'Account created successfully! Please sign in.'
        );
        setMessageType('success');

        setFormData({
          name: '',
          email,
          password: ''
        });

        setIsSignup(false);

      } else {
        const response = await api.post('/auth/login', {
          email,
          password
        });

        localStorage.setItem('token', response.data.token);
        localStorage.setItem(
          'currentUser',
          JSON.stringify(response.data.user)
        );

        window.dispatchEvent(new Event('auth-changed'));

        setMessage('Login successful!');
        setMessageType('success');

        setTimeout(() => {
          onClose();
          setMessage('');
        }, 700);
      }

    } catch (error) {
      console.error('Authentication error:', error);

      setMessage(
        error.response?.data?.message ||
        'Unable to connect to the server. Please try again.'
      );

      setMessageType('error');

    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      id="login-popup"
      className="popup active"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="popup-box">

        <button
          type="button"
          className="close-button"
          onClick={onClose}
        >
          ×
        </button>

        <div className="popup-symbol">B</div>

        <span className="popup-label">
          {isSignup ? 'JOIN BOOKVERSE' : 'WELCOME BACK'}
        </span>

        <h2>
          {isSignup
            ? <>Start a new <i>chapter.</i></>
            : <>Continue your <i>journey.</i></>
          }
        </h2>

        <p className="popup-text">
          {isSignup
            ? 'Create your account and enter a universe of stories.'
            : 'Sign in to continue your journey through BookVerse.'
          }
        </p>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <div className="input-box">
              <label htmlFor="auth-name">YOUR NAME</label>
              <input
                id="auth-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-box">
            <label htmlFor="auth-email">EMAIL ADDRESS</label>
            <input
              id="auth-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="auth-password">PASSWORD</label>
            <input
              id="auth-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="form-button"
            disabled={loading}
          >
            {loading
              ? 'PLEASE WAIT...'
              : isSignup
                ? 'CREATE ACCOUNT'
                : 'SIGN IN'
            }
            <span>↗</span>
          </button>

        </form>

        {message && (
          <p
            className={`auth-message ${messageType}`}
            role="status"
          >
            {message}
          </p>
        )}

        <p className="switch-text">
          {isSignup ? 'Already a member?' : 'New to BookVerse?'}

          <button type="button" onClick={switchMode}>
            {isSignup ? 'Sign in' : 'Create an account'}
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;
