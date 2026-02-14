
import React from 'react';
import { AppView } from '../types';
import { Home, CreditCard, Bell, Menu, QrCode } from 'lucide-react';

interface BottomNavProps {
  currentView: AppView;
  navigate: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, navigate }) => {
  const isActive = (view: AppView) => currentView === view;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white bottom-nav-shadow rounded-t-[32px] px-6 py-4 flex items-center justify-between z-50 border-t border-gray-50">
      <button 
        onClick={() => navigate(AppView.HOME)}
        className={`flex flex-col items-center gap-1 ${isActive(AppView.HOME) ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <Home size={24} />
        <span className="text-[10px] font-medium">Inicio</span>
      </button>
      
      <button 
        onClick={() => navigate(AppView.PRODUCTS)}
        className={`flex flex-col items-center gap-1 ${isActive(AppView.PRODUCTS) || isActive(AppView.PRODUCT_DETAIL) ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <CreditCard size={24} />
        <span className="text-[10px] font-medium">Cuentas</span>
      </button>

      {/* Center QR FAB */}
      <div className="relative -top-8">
        <button 
          onClick={() => navigate(AppView.SCAN_QR)}
          className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-200 text-white transform hover:scale-105 active:scale-95 transition-all"
        >
          <QrCode size={32} />
        </button>
      </div>

      <button 
        onClick={() => navigate(AppView.NOTIFICATIONS)}
        className={`flex flex-col items-center gap-1 ${isActive(AppView.NOTIFICATIONS) ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <Bell size={24} />
        <span className="text-[10px] font-medium">Avisos</span>
      </button>

      <button 
        onClick={() => navigate(AppView.SUPPORT)}
        className={`flex flex-col items-center gap-1 ${isActive(AppView.SUPPORT) ? 'text-blue-600' : 'text-gray-400'}`}
      >
        <Menu size={24} />
        <span className="text-[10px] font-medium">Menú</span>
      </button>
    </div>
  );
};

export default BottomNav;
