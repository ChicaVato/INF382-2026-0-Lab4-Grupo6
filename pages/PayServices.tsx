
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, Search, Lightbulb, Droplets, Wifi, Smartphone, ChevronRight } from 'lucide-react';

interface PayServicesProps {
  navigate: (view: AppView) => void;
}

const PayServices: React.FC<PayServicesProps> = ({ navigate }) => {
  const handlePay = (name: string, amount: string) => {
    navigate(AppView.SUCCESS, {
      type: 'Pago de servicio exitoso!',
      amount,
      target: name,
      origin: 'Cuenta Ahorros'
    });
  };

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.PAYMENTS)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Pago de Servicios</h1>
      </div>

      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          placeholder="Buscar empresa o servicio" 
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Categorías</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[24px] flex flex-col items-center gap-3 shadow-sm border border-gray-50">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Lightbulb size={24} />
            </div>
            <span className="font-semibold text-gray-700">Luz</span>
          </div>
          <div className="bg-white p-6 rounded-[24px] flex flex-col items-center gap-3 shadow-sm border border-gray-50">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Droplets size={24} />
            </div>
            <span className="font-semibold text-gray-700">Agua</span>
          </div>
          <div className="bg-white p-6 rounded-[24px] flex flex-col items-center gap-3 shadow-sm border border-gray-50">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Wifi size={24} />
            </div>
            <span className="font-semibold text-gray-700">Internet/TV</span>
          </div>
          <div className="bg-white p-6 rounded-[24px] flex flex-col items-center gap-3 shadow-sm border border-gray-50">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Smartphone size={24} />
            </div>
            <span className="font-semibold text-gray-700">Teléfono</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Servicios frecuentes</h3>
          <button className="text-blue-600 font-bold text-xs uppercase tracking-wide">Ver todos</button>
        </div>

        <div className="space-y-3">
          <div className="w-full bg-white p-4 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center font-bold text-xs">
                CFE
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Electricidad Casa</p>
                <p className="text-xs text-gray-400">Vence: 15 Oct</p>
              </div>
            </div>
            <button 
              onClick={() => handlePay('Electricidad Casa', '120.00')}
              className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold"
            >
              Pagar
            </button>
          </div>

          <div className="w-full bg-white p-4 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center font-bold text-[10px]">
                NFLX
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Netflix Mensual</p>
                <p className="text-xs text-gray-400">Vence: 20 Oct</p>
              </div>
            </div>
            <button 
              onClick={() => handlePay('Netflix Mensual', '14.99')}
              className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold"
            >
              Pagar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayServices;
