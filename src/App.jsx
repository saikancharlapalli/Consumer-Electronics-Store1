import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import DynamicBackgroundInterface from './components/DynamicBackgroundInterface';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CatalogSection from './components/CatalogSection';
import AuthPage from './components/AuthPage';
import ProfilePage from './components/ProfilePage';
import GuaranteesAndFooter from './components/GuaranteesAndFooter';
import QuickViewModal from './components/QuickViewModal';
import CompareModal from './components/CompareModal';
import AdminStudioModal from './components/AdminStudioModal';
import CheckoutModal from './components/CheckoutModal';
import CartDrawer from './components/CartDrawer';
import OrdersDrawer from './components/OrdersDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AccountDrawer from './components/AccountDrawer';
import AiAssistantWidget from './components/AiAssistantWidget';
import ToastContainer from './components/ToastContainer';

function StorefrontShell() {
  const { theme, currentPath } = useStore();

  const renderPage = () => {
    switch (currentPath) {
      case '/auth':
      case '/login':
      case '/register':
      case '/admin-login':
        return <AuthPage />;
      case '/profile':
        return <ProfilePage />;
      case '/catalog':
        return <CatalogSection />;
      default:
        return (
          <>
            <HeroSection />
            <CatalogSection />
          </>
        );
    }
  };

  return (
    <div
      className={`min-h-screen ${theme.rootBg} font-sans antialiased transition-colors duration-500 relative overflow-x-clip flex flex-col justify-between`}
    >
      <DynamicBackgroundInterface />
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <GuaranteesAndFooter />

      {/* Modals */}
      <QuickViewModal />
      <CompareModal />
      <AdminStudioModal />
      <CheckoutModal />

      {/* Slide-over Drawers */}
      <CartDrawer />
      <OrdersDrawer />
      <WishlistDrawer />
      <AccountDrawer />

      {/* Floating AI Shopping Assistant & Toasts */}
      <AiAssistantWidget />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
