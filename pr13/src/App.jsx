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

function App() {
  return (
    <>
      <Header />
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
      <Footer />
    </>
  );
}

export default App;
