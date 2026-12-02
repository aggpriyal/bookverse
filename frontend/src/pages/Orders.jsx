import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [bookImages, setBookImages] = useState({});

    useEffect(() => {
        fetchOrders();

        function handleAuthChange() {
            fetchOrders();
        }

        window.addEventListener('auth-changed', handleAuthChange);

        return () => {
            window.removeEventListener('auth-changed', handleAuthChange);
        };
    }, []);

    async function fetchOrders() {
        const token = localStorage.getItem('token');

        if (!token) {
            setOrders([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await api.get('/orders/my-orders', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

            setOrders(response.data);

            // Fetch book cover images from the Books collection
            const booksResponse = await api.get('/books');

            const images = {};

                booksResponse.data.forEach((book) => {
                    images[String(book._id)] = book.image;
            });

            // console.log('Books fetched:', booksResponse.data);
            // console.log('Book image mapping:', images);
            // console.log('First order item:', response.data[0]?.items?.[0]);

            setBookImages(images);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setError(
                err.response?.data?.message ||
                'Unable to load your orders. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    }

    function formatDate(date) {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    function formatPrice(price) {
        return Number(price).toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        });
    }

    if (loading) {
        return (
            <div className="orders-page">
                <p className="orders-message">Loading your orders...</p>
            </div>
        );
    }

    if (!localStorage.getItem('token')) {
        return (
            <div className="orders-page">
                <div className="orders-empty">
                    <h2>Sign in to view your orders.</h2>
                    <p>Your reading journey and purchases will appear here.</p>
                    <Link to="/books" className="orders-link">
                        EXPLORE BOOKS ↗
                    </Link>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="orders-page">
                <p className="orders-message">{error}</p>
                <button onClick={fetchOrders} className="orders-retry">
                    TRY AGAIN
                </button>
            </div>
        );
    }

    return (
        <main className="orders-page">
            <div className="orders-heading">
                <span className="orders-label">YOUR BOOKVERSE ACCOUNT</span>
                <h1>My <i>Orders.</i></h1>
                <p>Every story you've chosen, all in one place.</p>
            </div>

            {orders.length === 0 ? (
                <div className="orders-empty">
                    <h2>No orders yet.</h2>
                    <p>Your next favourite story is waiting to be discovered.</p>
                    <Link to="/books" className="orders-link">
                        EXPLORE BOOKS ↗
                    </Link>
                </div>
            ) : (
                <div className="orders-list">
                    <div className="orders-count">
                        {orders.length} {orders.length === 1 ? 'ORDER' : 'ORDERS'}
                    </div>

                    {orders.map((order) => (
                        <article className="order-card" key={order._id}>
                            <div className="order-top">
                                <div>
                                    <span className="order-small-label">ORDER PLACED</span>
                                    <p>
                                        {order.createdAt
                                            ? formatDate(order.createdAt)
                                            : 'Date unavailable'}
                                    </p>
                                </div>

                                <div>
                                    <span className="order-small-label">TOTAL</span>
                                    <p>{formatPrice(order.total)}</p>
                                </div>

                                <div>
                                    <span className="order-small-label">PAYMENT</span>
                                    <p>{order.paymentMethod?.toUpperCase() || 'N/A'}</p>
                                </div>

                                <div>
                                    <span className="order-small-label">STATUS</span>
                                    <p className="order-status">
                                        {order.status || 'Order Placed'}
                                    </p>
                                </div>
                            </div>

                            <div className="order-items">
                                {order.items?.map((item, index) => (
                                    <div className="order-item" key={index}>
                                        <div className="order-book-cover">
                                            
                                        <img
                                            src={
                                                bookImages[String(item.book?._id || item.book || item.bookId)]
                                                    ? `http://localhost:3000${bookImages[String(item.book?._id || item.book || item.bookId)]}`
                                                    : ''
                                            }
                                            alt={item.title}
                                            onError={(event) => {
                                                event.currentTarget.style.display = 'none';
                                            }}
                                        />

                                        </div>

                                        <div className="order-book-info">
                                            <h3>{item.title}</h3>
                                            <p>By {item.author}</p>
                                            <span>Quantity: {item.quantity}</span>
                                        </div>

                                        <div className="order-book-price">
                                            {formatPrice(item.price * item.quantity)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="order-bottom">
                                <span>DELIVERING TO</span>
                                <p>{order.name} · {order.pincode}</p>
                                <p>{order.address}</p>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Orders;
