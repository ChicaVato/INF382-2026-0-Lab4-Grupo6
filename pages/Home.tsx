
import React, { useState } from 'react';
import { AppView } from '../types';
import { Eye, EyeOff, Search, RefreshCw, Smartphone, Package, Settings, HelpCircle, ChevronRight } from 'lucide-react';

interface HomeProps {
  navigate: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">Buenos días,</p>
          <h2 className="text-2xl font-bold text-gray-900">Hola, Alejandro</h2>
        </div>
        <button 
          onClick={() => navigate(AppView.PROFILE)}
          className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md"
        >
          <img src="https://picsum.photos/seed/alejandro/100/100" alt="Profile" />
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-blue-gradient rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-4">
            <span className="text-blue-100 text-sm opacity-80">Saldo disponible</span>
            <button onClick={() => setShowBalance(!showBalance)} className="text-blue-100">
              {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
          <div className="text-4xl font-bold mb-8">
            {showBalance ? '$ 12,450.80' : '******'}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-blue-200 mb-1 opacity-60">Cuenta Ahorros</p>
            <p className="font-mono tracking-widest">**** 8923</p>
          </div>
        </div>
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400 opacity-20 rounded-full -ml-8 -mb-8"></div>
      </div>

      {/* Operations Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Operaciones</h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => navigate(AppView.PRODUCTS)}
            className="bg-white p-6 rounded-[24px] flex flex-col items-start gap-4 shadow-sm border border-gray-50"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Search size={20} />
            </div>
            <span className="font-semibold text-gray-800">Consultas</span>
          </button>
          <button 
            onClick={() => navigate(AppView.TRANSFERS)}
            className="bg-white p-6 rounded-[24px] flex flex-col items-start gap-4 shadow-sm border border-gray-50"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <RefreshCw size={20} />
            </div>
            <span className="font-semibold text-gray-800">Transferencias</span>
          </button>
          <button 
            onClick={() => navigate(AppView.PAYMENTS)}
            className="bg-white p-6 rounded-[24px] flex flex-col items-start gap-4 shadow-sm border border-gray-50"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Smartphone size={20} />
            </div>
            <span className="font-semibold text-gray-800">Pagos</span>
          </button>
          <button 
            onClick={() => navigate(AppView.PRODUCTS)}
            className="bg-white p-6 rounded-[24px] flex flex-col items-start gap-4 shadow-sm border border-gray-50"
          >
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Package size={20} />
            </div>
            <span className="font-semibold text-gray-800">Productos</span>
          </button>
        </div>
      </div>

      {/* More Options */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Más opciones</h3>
        <div className="space-y-3">
          <button 
            onClick={() => navigate(AppView.SECURITY)}
            className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <Settings size={20} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">Configuración y Seguridad</p>
                <p className="text-xs text-gray-400">Gestiona tu perfil y claves</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
          <button 
            onClick={() => navigate(AppView.SUPPORT)}
            className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                <HelpCircle size={20} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">Soporte / Ayuda</p>
                <p className="text-xs text-gray-400">¿Necesitas asistencia?</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
