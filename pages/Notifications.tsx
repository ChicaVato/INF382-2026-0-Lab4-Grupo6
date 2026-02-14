
import React, { useState } from 'react';
import { AppView } from '../types';
import { ChevronLeft, ShoppingBag, RefreshCw, Tag, Shield, Info } from 'lucide-react';

interface NotificationsProps {
  navigate: (view: AppView) => void;
}

const Notifications: React.FC<NotificationsProps> = ({ navigate }) => {
  const [switches, setSwitches] = useState({
    shopping: true,
    transfers: true,
    promos: false,
    security: true
  });

  const toggleSwitch = (key: keyof typeof switches) => {
    if (key === 'security') return; // Cannot disable security
    setSwitches(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900 p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Notificaciones</h1>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed">Personaliza cómo y cuándo quieres recibir tus alertas bancarias.</p>

      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">MOVIMIENTOS</p>
          
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <ShoppingBag size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">Alertas de compras</p>
                <p className="text-xs text-gray-400">Notificaciones de cargos</p>
              </div>
            </div>
            <button 
              onClick={() => toggleSwitch('shopping')}
              className={`w-12 h-6 rounded-full relative shadow-inner transition-colors duration-200 ${switches.shopping ? 'bg-blue-600' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-200 ${switches.shopping ? 'right-0.5' : 'left-0.5'}`}></div>
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <RefreshCw size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">Avisos de transferencias</p>
                <p className="text-xs text-gray-400">Envíos y recepciones</p>
              </div>
            </div>
            <button 
              onClick={() => toggleSwitch('transfers')}
              className={`w-12 h-6 rounded-full relative shadow-inner transition-colors duration-200 ${switches.transfers ? 'bg-blue-600' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-200 ${switches.transfers ? 'right-0.5' : 'left-0.5'}`}></div>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">GENERAL</p>
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-50 flex items-center justify-between opacity-80">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                <Tag size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">Promociones y ofertas</p>
                <p className="text-xs text-gray-400">Beneficios exclusivos</p>
              </div>
            </div>
            <button 
              onClick={() => toggleSwitch('promos')}
              className={`w-12 h-6 rounded-full relative shadow-inner transition-colors duration-200 ${switches.promos ? 'bg-blue-600' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-200 ${switches.promos ? 'right-0.5' : 'left-0.5'}`}></div>
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">Alertas de seguridad</p>
                <p className="text-xs text-gray-400">Accesos y cambios de clave</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-blue-600 rounded-full relative shadow-inner cursor-not-allowed">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-[24px] flex gap-4 border border-blue-100 shadow-sm">
            <Info className="text-blue-600 shrink-0" size={24} />
            <p className="text-xs text-blue-800 leading-relaxed font-medium">
                Recibirás estas notificaciones a través de notificaciones push en tu dispositivo y/o correo electrónico registrado.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
