import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const CartContext = createContext();

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('currentUser'));
  } catch {
    return null;
  }
}

function loadCart(email) {
  if (!email) return [];

  try {
    return JSON.parse(
      localStorage.getItem(`cart_${email}`)
    ) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartData, setCartData] = useState(() => {
    const user = getCurrentUser();

    return {
      email: user?.email || null,
      cart: loadCart(user?.email)
    };
  });

  // Save cart whenever it changes
  useEffect(() => {
    if (cartData.email) {
      localStorage.setItem(
        `cart_${cartData.email}`,
        JSON.stringify(cartData.cart)
      );
    }
  }, [cartData]);

  // Reload cart when the logged-in user changes
  useEffect(() => {
    function handleAuthChange() {
      const user = getCurrentUser();
      const email = user?.email || null;

      setCartData({
        email,
        cart: loadCart(email)
      });
    }

    window.addEventListener('auth-changed', handleAuthChange);

    return () => {
      window.removeEventListener(
        'auth-changed',
        handleAuthChange
      );
    };
  }, []);

  function addToCart(book) {
    if (!cartData.email) return false;

    const bookId = String(book.id || book._id);

    setCartData(prev => {
      const existingBook = prev.cart.find(
        item => String(item.id) === bookId
      );

      let updatedCart;

      if (existingBook) {
        updatedCart = prev.cart.map(item =>
          String(item.id) === bookId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...prev.cart,
          {
            id: bookId,
            title: book.title,
            author: book.author,
            price: book.price,
            image: book.image,
            quantity: 1
          }
        ];
      }

      return { ...prev, cart: updatedCart };
    });

    return true;
  }

  function increaseQuantity(id) {
    setCartData(prev => ({
      ...prev,
      cart: prev.cart.map(item =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }));
  }

  function decreaseQuantity(id) {
    setCartData(prev => ({
      ...prev,
      cart: prev.cart
        .map(item =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    }));
  }

  function removeFromCart(id) {
    setCartData(prev => ({
      ...prev,
      cart: prev.cart.filter(
        item => String(item.id) !== String(id)
      )
    }));
  }

  function clearCart() {
    setCartData(prev => ({
      ...prev,
      cart: []
    }));
  }

  const total = cartData.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart: cartData.cart,
        total,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
