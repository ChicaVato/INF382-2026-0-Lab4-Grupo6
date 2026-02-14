
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, PiggyBank, Landmark, CreditCard, Plus, ChevronRight } from 'lucide-react';

interface ProductsProps {
  navigate: (view: AppView, data?: any) => void;
}

const Products: React.FC<ProductsProps> = ({ navigate }) => {
  const accounts = [
    { id: '1', name: 'Cuenta de Ahorros', number: '**** 8923', balance: '$ 12,450.80', type: 'SAVINGS' },
    { id: '2', name: 'Cuenta Corriente', number: '**** 4421', balance: '$ 3,210.50', type: 'CHECKING' }
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(AppView.HOME)} className="text-gray-900 p-2 -ml-2">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Mis Productos</h1>
        </div>
        <button 
          onClick={() => navigate(AppView.PROFILE)}
          className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md"
        >
          <img src="https://picsum.photos/seed/alejandro/100/100" alt="Profile" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-lg font-bold text-gray-900">Mis Cuentas</h3>
          <button 
            onClick={() => navigate(AppView.ALL_PRODUCTS)}
            className="text-blue-600 font-bold text-xs hover:underline"
          >
            Ver todas
          </button>
        </div>

        <div className="space-y-4">
          {accounts.map(acc => (
            <div key={acc.id} className="bg-white p-6 rounded-[28px] shadow-sm border border-gray-50 relative group transition-all hover:border-blue-100">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                    {acc.type === 'SAVINGS' ? <PiggyBank size={24} /> : <Landmark size={24} />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{acc.name}</p>
                    <p className="text-xs text-gray-400">{acc.number}</p>
                  </div>
                </div>
                <span className="bg-emerald-50 text-emerald-600 text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-wider">ACTIVA</span>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-400">Saldo disponible</p>
                <p className="text-3xl font-bold text-gray-900">{acc.balance}</p>
              </div>
              <button 
                onClick={() => navigate(AppView.PRODUCT_DETAIL, acc)}
                className="absolute bottom-6 right-6 text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
              >
                Ver detalle <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 px-1">Mis Créditos</h3>
        <div className="bg-white p-6 rounded-[28px] shadow-sm border border-gray-50 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                <CreditCard size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-800">Tarjeta Gold</p>
                <p className="text-xs text-gray-400">**** 9012</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-400 mb-1">Deuda actual</p>
                    <p className="text-xl font-bold text-gray-900">$ 850.00</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400 mb-1 text-right">Próximo pago</p>
                    <p className="text-xl font-bold text-gray-900 text-right">15 Oct</p>
                </div>
            </div>

            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-[42%] h-full bg-purple-600"></div>
            </div>

            <div className="flex justify-between items-center">
                <p className="text-[10px] text-gray-400">Límite: $ 2,000.00</p>
                <button 
                  onClick={() => navigate(AppView.SUCCESS, { type: 'Pago de tarjeta', amount: '850.00', target: 'Tarjeta Gold **** 9012', origin: 'Cuenta de Ahorros' })}
                  className="bg-purple-50 text-purple-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-purple-100 transition-colors"
                >
                    Pagar tarjeta
                </button>
            </div>
        </div>
      </div>

      <button 
        onClick={() => navigate(AppView.REQUEST_PRODUCT)}
        className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-blue-200 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
      >
        <Plus size={24} /> Solicitar nuevo producto
      </button>
    </div>
  );
};

export default Products;
