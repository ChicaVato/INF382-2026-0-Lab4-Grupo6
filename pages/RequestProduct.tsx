
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, CreditCard, Landmark, PiggyBank, Briefcase, ChevronRight } from 'lucide-react';

interface RequestProductProps {
  navigate: (view: AppView) => void;
}

const RequestProduct: React.FC<RequestProductProps> = ({ navigate }) => {
  const options = [
    { title: 'Tarjeta de Crédito', icon: <CreditCard />, desc: 'Hasta $10,000 de línea', color: 'bg-purple-50 text-purple-600' },
    { title: 'Préstamo Personal', icon: <Landmark />, desc: 'Aprobación inmediata', color: 'bg-blue-50 text-blue-600' },
    { title: 'Cuenta de Ahorros', icon: <PiggyBank />, desc: 'Gana hasta 5% TEA', color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Seguro de Vida', icon: <Briefcase />, desc: 'Protección para tu familia', color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.PRODUCTS)} className="text-gray-900 p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Solicitar Producto</h1>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed">
        Descubre los productos financieros diseñados para ayudarte a crecer.
      </p>

      <div className="space-y-4">
        {options.map((opt, i) => (
          <button 
            key={i}
            onClick={() => navigate(AppView.SUCCESS, { type: 'Solicitud enviada', amount: 'Pendiente', target: opt.title, origin: 'Evaluación Digital' })}
            className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50 hover:border-blue-200 transition-all group"
          >
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${opt.color}`}>
                {opt.icon}
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800 text-lg">{opt.title}</p>
                <p className="text-sm text-gray-400">{opt.desc}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-500" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default RequestProduct;
