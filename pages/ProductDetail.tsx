
import React from 'react';
import { AppView } from '../types';
// Fixed: Added Landmark icon to the imports from lucide-react
import { ChevronLeft, Share2, Download, Search, ChevronRight, Landmark } from 'lucide-react';

interface ProductDetailProps {
  navigate: (view: AppView) => void;
  product: any;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ navigate, product }) => {
  if (!product) return null;

  const transactions = [
    { id: '1', title: 'Starbucks Coffee', date: 'Hoy, 09:30 AM', amount: '-$ 12.50', category: 'Food' },
    { id: '2', title: 'Depósito de Nómina', date: 'Ayer, 06:00 PM', amount: '+$ 2,400.00', category: 'Income' },
    { id: '3', title: 'Netflix Subscription', date: '12 Oct, 10:15 AM', amount: '-$ 15.99', category: 'Entertainment' },
    { id: '4', title: 'Supermercado Metro', date: '11 Oct, 04:45 PM', amount: '-$ 156.20', category: 'Groceries' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F0F5FF]">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(AppView.PRODUCTS)} className="text-gray-900 p-2 -ml-2">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Detalle de Cuenta</h1>
          <button className="text-gray-900 p-2">
            <Share2 size={20} />
          </button>
        </div>

        <div className="bg-blue-gradient rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden">
          <p className="text-blue-100 text-sm opacity-80 mb-1">{product.name}</p>
          <p className="text-4xl font-bold mb-6">{product.balance}</p>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blue-200 mb-1 opacity-60">Número de cuenta</p>
              <p className="font-mono tracking-widest">{product.number}</p>
            </div>
            <div className="flex gap-2">
              <button className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Download size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[40px] mt-4 p-8 space-y-6 shadow-inner">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Movimientos</h3>
          <button className="text-gray-400">
            <Search size={20} />
          </button>
        </div>

        <div className="space-y-6">
          {transactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <Landmark size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{tx.title}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-sm ${tx.amount.startsWith('+') ? 'text-emerald-500' : 'text-gray-800'}`}>
                  {tx.amount}
                </p>
                <div className="flex items-center justify-end gap-1 text-[10px] text-gray-300">
                  Ver detalle <ChevronRight size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold text-sm">
          Ver movimientos anteriores
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
