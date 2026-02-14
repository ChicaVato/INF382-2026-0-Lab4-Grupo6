
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, Info, HelpCircle, MessageCircle, AlertTriangle, Phone, Mail, ChevronRight } from 'lucide-react';

interface SupportProps {
  navigate: (view: AppView) => void;
}

const Support: React.FC<SupportProps> = ({ navigate }) => {
  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Soporte / Ayuda</h1>
      </div>

      <div className="bg-blue-50 p-6 rounded-[24px] flex gap-4">
        <Info className="text-blue-600 shrink-0" size={24} />
        <p className="text-xs text-blue-800 leading-relaxed font-medium">
          Estamos disponibles las 24 horas para ayudarte con cualquier consulta sobre tu cuenta.
        </p>
      </div>

      <div className="space-y-4">
        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <HelpCircle size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800">Preguntas Frecuentes</p>
              <p className="text-xs text-gray-400">Encuentra respuestas rápidas</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <MessageCircle size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800">Chat / Contacto</p>
              <p className="text-xs text-gray-400">Habla con un asesor en tiempo real</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>

        <button className="w-full bg-white p-6 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800">Reportar un problema</p>
              <p className="text-xs text-gray-400">Infórmanos sobre errores</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-300" />
        </button>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">OTROS CANALES</p>
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm font-semibold text-gray-700">
            <Phone size={18} className="text-blue-600" /> Llamar
          </button>
          <button className="flex items-center justify-center gap-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm font-semibold text-gray-700">
            <Mail size={18} className="text-blue-600" /> Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default Support;
