import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import TrackOrderPage from './pages/TrackOrderPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

type Page =
  | { name: 'home' }
  | { name: 'products' }
  | { name: 'product'; productId: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'payment'; orderData: string }
  | { name: 'success'; orderId: string }
  | { name: 'track' }
  | { name: 'about' }
  | { name: 'contact' };

function App() {
  const [currentPage, setCurrentPage] = useState<Page>({ name: 'home' });

  const navigate = (page: string, data?: string) => {
    switch (page) {
      case 'home':
        setCurrentPage({ name: 'home' });
        break;
      case 'products':
        setCurrentPage({ name: 'products' });
        break;
      case 'product':
        if (data) setCurrentPage({ name: 'product', productId: data });
        break;
      case 'cart':
        setCurrentPage({ name: 'cart' });
        break;
      case 'checkout':
        setCurrentPage({ name: 'checkout' });
        break;
      case 'payment':
        if (data) setCurrentPage({ name: 'payment', orderData: data });
        break;
      case 'success':
        if (data) setCurrentPage({ name: 'success', orderId: data });
        break;
      case 'track':
        setCurrentPage({ name: 'track' });
        break;
      case 'about':
        setCurrentPage({ name: 'about' });
        break;
      case 'contact':
        setCurrentPage({ name: 'contact' });
        break;
    }
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage.name) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'products':
        return <ProductsPage onNavigate={navigate} />;
      case 'product':
        return <ProductDetailPage productId={currentPage.productId} onNavigate={navigate} />;
      case 'cart':
        return <CartPage onNavigate={navigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={navigate} />;
      case 'payment':
        return <PaymentPage orderData={currentPage.orderData} onNavigate={navigate} />;
      case 'success':
        return <OrderSuccessPage orderId={currentPage.orderId} onNavigate={navigate} />;
      case 'track':
        return <TrackOrderPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header currentPage={currentPage.name} onNavigate={navigate} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </CartProvider>
  );
}

export default App;
