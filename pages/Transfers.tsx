
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, RefreshCw, UserPlus, Landmark, Globe, ChevronRight } from 'lucide-react';

interface TransfersProps {
  navigate: (view: AppView) => void;
}

const Transfers: React.FC<TransfersProps> = ({ navigate }) => {
  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Transferir</h1>
      </div>

      <p className="text-sm text-gray-500">Selecciona el tipo de transferencia que deseas realizar</p>

      <div className="space-y-4">
        <button 
          onClick={() => navigate(AppView.TRANSFER_BETWEEN)}
          className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 group hover:border-blue-200 transition-all"
        >
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <RefreshCw size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Entre mis cuentas</p>
              <p className="text-sm text-gray-400">Mover dinero entre tus productos</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-400" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 opacity-80">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <UserPlus size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">A terceros</p>
              <p className="text-sm text-gray-400">Cuentas del mismo banco</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 opacity-80">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Landmark size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">A otras financieras</p>
              <p className="text-sm text-gray-400">Transferencias interbancarias</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 opacity-80">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Globe size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Al exterior</p>
              <p className="text-sm text-gray-400">Transferencias internacionales</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>
      </div>
    </div>
  );
};

export default Transfers;
