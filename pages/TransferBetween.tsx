
import React, { useState } from 'react';
import { AppView } from '../types';
import { ChevronLeft, Landmark, CreditCard, PiggyBank, Home, ArrowRight } from 'lucide-react';

interface TransferBetweenProps {
  navigate: (view: AppView, data?: any) => void;
}

const TransferBetween: React.FC<TransferBetweenProps> = ({ navigate }) => {
  const [amount, setAmount] = useState('0.00');

  const handleContinue = () => {
    navigate(AppView.SUCCESS, {
      type: 'Transferencia Exitosa',
      amount: amount,
      target: 'Tarjeta de Crédito Black',
      origin: 'Cuenta Ahorros'
    });
  };

  return (
    <div className="min-h-screen bg-[#F0F5FF] flex flex-col p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.TRANSFERS)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Transferir entre mis cuentas</h1>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">DESDE</p>
        <div className="bg-blue-gradient rounded-[24px] p-6 text-white shadow-xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-400/30 rounded-lg flex items-center justify-center">
                <Landmark size={16} />
              </div>
              <span className="font-semibold">Cuenta Ahorros</span>
            </div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">Origen</span>
          </div>
          <div className="text-3xl font-bold mb-1">$ 12,450.80</div>
          <p className="text-[10px] text-blue-100 opacity-80 mb-4">Saldo disponible</p>
          <div className="pt-4 border-t border-white/10 text-xs font-mono opacity-80">
            **** 8923
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">MONTO A TRANSFERIR</p>
        <div className="bg-white p-8 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
          <span className="text-2xl font-bold text-gray-400">$</span>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 text-center text-4xl font-bold focus:outline-none placeholder:text-gray-200"
            placeholder="0.00"
          />
          <span className="text-xs font-bold text-gray-400">USD</span>
        </div>
      </div>

      <div className="space-y-3 flex-1">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">HACIA</p>
        
        <button className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border-2 border-blue-500 relative ring-4 ring-blue-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Tarjeta de Crédito Black</p>
              <p className="text-xs text-gray-400">Deuda actual: <span className="font-bold text-gray-800">$450.00</span></p>
            </div>
          </div>
          <div className="text-xs text-gray-400 flex flex-col items-end">
            <span>**** 4512</span>
            <div className="w-5 h-5 rounded-full bg-blue-600 mt-1"></div>
          </div>
        </button>

        <button className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50 opacity-60">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <PiggyBank size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Meta Ahorro Viaje</p>
              <p className="text-xs text-gray-400">Saldo: <span className="font-bold text-gray-800">$2,100.50</span></p>
            </div>
          </div>
          <div className="text-xs text-gray-400 flex flex-col items-end">
            <span>**** 9901</span>
            <div className="w-5 h-5 rounded-full border-2 border-gray-200 mt-1"></div>
          </div>
        </button>

        <button className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50 opacity-60">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
              <Home size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Cuenta Corriente</p>
              <p className="text-xs text-gray-400">Saldo: <span className="font-bold text-gray-800">$530.25</span></p>
            </div>
          </div>
          <div className="text-xs text-gray-400 flex flex-col items-end">
            <span>**** 1122</span>
            <div className="w-5 h-5 rounded-full border-2 border-gray-200 mt-1"></div>
          </div>
        </button>
      </div>

      <button 
        onClick={handleContinue}
        className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-blue-200 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
      >
        Continuar <ArrowRight size={20} />
      </button>
    </div>
  );
};

export default TransferBetween;
