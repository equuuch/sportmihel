import { useEffect, useState } from 'react';
import { items } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import Advantages from './components/Advantages';
import ProductList from './components/ProductList';
import Gallery from './components/Gallery';
import HowToOrder from './components/HowToOrder';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import OrderSection from './components/OrderSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import CartModal from './components/CartModal';

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem('sportmihel_token') || '');
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sportmihel_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('sportmihel_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState(() => localStorage.getItem('sportmihel_theme') || 'light');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('sportmihel_theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem('sportmihel_cart', JSON.stringify(cart));
  }, [cart]);

  function handleAuthSuccess(user, jwtToken) {
    setCurrentUser(user);
    setToken(jwtToken);
    localStorage.setItem('sportmihel_user', JSON.stringify(user));
    localStorage.setItem('sportmihel_token', jwtToken);
  }

  function handleLogout() {
    setCurrentUser(null);
    setToken('');
    setIsAdminOpen(false);
    localStorage.removeItem('sportmihel_user');
    localStorage.removeItem('sportmihel_token');
  }

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleUpdateCartQty(id, nextQty) {
    if (nextQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  }

  function handleRemoveFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onToggleAdmin={setIsAdminOpen}
        isAdminOpen={isAdminOpen}
        cartCount={cartCount}
        onOpenCart={() => setCartModalOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      {isAdminOpen ? (
        <main>
          <AdminPanel
            token={token}
            currentUser={currentUser}
            onClose={() => setIsAdminOpen(false)}
          />
        </main>
      ) : (
        <main>
          <Hero />
          <Advantages />
          <ProductList items={items} onAddToCart={handleAddToCart} cart={cart} />
          <Gallery />
          <HowToOrder />
          <Reviews />
          <Faq />
          <OrderSection />
        </main>
      )}

      <Footer />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <CartModal
        isOpen={cartModalOpen}
        onClose={() => setCartModalOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        token={token}
        currentUser={currentUser}
      />

      {showScrollTop && (
        <button
          type="button"
          className="to-top-btn is-visible"
          aria-label="Вернуться наверх"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          &#8679;
        </button>
      )}
    </>
  );
}

export default App;
