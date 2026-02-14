
import React, { useState } from 'react';
import { AppView } from './types';
import Login from './pages/Login';
import Home from './pages/Home';
import Products from './pages/Products';
import Transfers from './pages/Transfers';
import Payments from './pages/Payments';
import Security from './pages/Security';
import Support from './pages/Support';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import TransferBetween from './pages/TransferBetween';
import PayServices from './pages/PayServices';
import SuccessReceipt from './pages/SuccessReceipt';
import ProductDetail from './pages/ProductDetail';
import RequestProduct from './pages/RequestProduct';
import ScanQR from './pages/ScanQR';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const navigate = (view: AppView, data?: any) => {
    if (data) {
      if (view === AppView.SUCCESS) {
        setLastTransaction(data);
      }
      if (view === AppView.PRODUCT_DETAIL) {
        setSelectedProduct(data);
      }
    }
    setCurrentView(view);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView(AppView.HOME);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView(AppView.LOGIN);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LOGIN:
        return <Login onLogin={handleLogin} />;
      case AppView.HOME:
        return <Home navigate={navigate} />;
      case AppView.PRODUCTS:
      case AppView.ALL_PRODUCTS:
        return <Products navigate={navigate} />;
      case AppView.TRANSFERS:
        return <Transfers navigate={navigate} />;
      case AppView.PAYMENTS:
        return <Payments navigate={navigate} />;
      case AppView.SECURITY:
        return <Security navigate={navigate} />;
      case AppView.SUPPORT:
        return <Support navigate={navigate} />;
      case AppView.PROFILE:
        return <Profile navigate={navigate} onLogout={handleLogout} />;
      case AppView.NOTIFICATIONS:
        return <Notifications navigate={navigate} />;
      case AppView.TRANSFER_BETWEEN:
        return <TransferBetween navigate={navigate} />;
      case AppView.PAY_SERVICES:
        return <PayServices navigate={navigate} />;
      case AppView.SUCCESS:
        return <SuccessReceipt navigate={navigate} transaction={lastTransaction} />;
      case AppView.PRODUCT_DETAIL:
        return <ProductDetail navigate={navigate} product={selectedProduct} />;
      case AppView.REQUEST_PRODUCT:
        return <RequestProduct navigate={navigate} />;
      case AppView.SCAN_QR:
        return <ScanQR navigate={navigate} />;
      default:
        return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-[#F0F5FF] overflow-hidden relative shadow-2xl border-x border-gray-100">
      <div className="flex-1 overflow-y-auto pb-24">
        {renderView()}
      </div>
      {isLoggedIn && currentView !== AppView.LOGIN && currentView !== AppView.SUCCESS && currentView !== AppView.SCAN_QR && (
        <BottomNav currentView={currentView} navigate={navigate} />
      )}
    </div>
  );
};

export default App;
