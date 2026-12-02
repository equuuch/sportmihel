import { useState } from 'react';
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

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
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

  return (
    <>
      <Header
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onToggleAdmin={setIsAdminOpen}
        isAdminOpen={isAdminOpen}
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
          <ProductList items={items} />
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
    </>
  );
}

export default App;
