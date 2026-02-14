
import React from 'react';
import { AppView } from '../types';
import { Check, Share2, ChevronLeft } from 'lucide-react';

interface SuccessReceiptProps {
  navigate: (view: AppView) => void;
  transaction: any;
}

const SuccessReceipt: React.FC<SuccessReceiptProps> = ({ navigate, transaction }) => {
  const data = transaction || {
    type: 'Pago de cuota exitoso!',
    amount: '450.00',
    target: 'Préstamo Personal',
    origin: 'Ahorro Simple'
  };

  return (
    <div className="min-h-screen bg-[#F0F5FF] flex flex-col p-6 items-center">
      <div className="w-full flex items-center justify-start mb-8">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-xl mr-6">Comprobante</h1>
      </div>

      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6 mt-4">
        <Check size={40} strokeWidth={3} />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">¡{data.type}!</h2>
      <p className="text-gray-500 text-sm text-center mb-8">Tu transacción se ha procesado correctamente.</p>

      <div className="w-full bg-white rounded-[32px] p-8 shadow-xl relative overflow-hidden mb-12">
        {/* Ticket punch holes decoration */}
        <div className="absolute top-1/2 left-0 w-6 h-6 bg-[#F0F5FF] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-0 w-6 h-6 bg-[#F0F5FF] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-8">
          <p className="text-gray-400 text-sm font-medium mb-1">Monto pagado</p>
          <p className="text-4xl font-bold text-gray-900">$ {data.amount}</p>
        </div>

        <div className="border-t border-dashed border-gray-100 my-8"></div>

        <div className="space-y-5">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Tipo de operación</span>
            <span className="font-bold text-gray-800 text-right">{data.target}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Cuenta origen</span>
            <div className="text-right">
                <p className="font-bold text-gray-800">{data.origin}</p>
                <p className="text-xs text-gray-400">**** 8421</p>
            </div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Nº Operación</span>
            <span className="font-bold text-gray-800">0004582193</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Fecha y hora</span>
            <span className="font-bold text-gray-800">12 Oct 2023 - 14:30</span>
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        <button className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-blue-200 flex items-center justify-center gap-3">
          <Share2 size={20} /> Compartir comprobante
        </button>
        <button 
          onClick={() => navigate(AppView.HOME)}
          className="w-full py-5 bg-white text-blue-600 rounded-[24px] font-bold text-lg border border-blue-50"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
};

export default SuccessReceipt;
