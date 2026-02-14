
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, Lightbulb, Smartphone, Landmark, LayoutGrid, Info, ChevronRight } from 'lucide-react';

interface PaymentsProps {
  navigate: (view: AppView) => void;
}

const Payments: React.FC<PaymentsProps> = ({ navigate }) => {
  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">¿Qué deseas pagar?</h1>
      </div>

      <div className="space-y-4">
        <button 
          onClick={() => navigate(AppView.PAY_SERVICES)}
          className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 group hover:border-blue-200 transition-all"
        >
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
              <Lightbulb size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Servicios</p>
              <p className="text-sm text-gray-400">Luz, agua, teléfono, gas...</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 opacity-80">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <LayoutGrid size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Tarjetas</p>
              <p className="text-sm text-gray-400">Pago de tarjetas de crédito</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 opacity-80">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
              <Landmark size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Créditos</p>
              <p className="text-sm text-gray-400">Cuotas de préstamos</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <div className="bg-blue-50 p-6 rounded-[24px] flex gap-4 mt-8">
            <Info className="text-blue-600 shrink-0" size={24} />
            <p className="text-xs text-blue-800 leading-relaxed font-medium">
                Recuerda que puedes programar tus pagos recurrentes desde la sección de configuración.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Payments;
