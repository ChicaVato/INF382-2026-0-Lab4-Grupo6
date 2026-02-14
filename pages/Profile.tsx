
import React from 'react';
import { AppView } from '../types';
import { ChevronLeft, LogOut, User, Mail, Phone, MapPin } from 'lucide-react';

interface ProfileProps {
  navigate: (view: AppView) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ navigate, onLogout }) => {
  return (
    <div className="p-6 space-y-8 flex flex-col h-full">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900 p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-xl mr-6">Perfil del usuario</h1>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img src="https://picsum.photos/seed/alejandro/200/200" alt="Profile" />
            </div>
        </div>
        <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">Alejandro Torres</h2>
            <p className="text-gray-400 font-medium">Cliente Preferencial</p>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        <div className="bg-white p-5 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                    <User size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">NOMBRE COMPLETO</p>
                    <p className="font-semibold text-gray-800">Alejandro Torres Martínez</p>
                </div>
            </div>
        </div>

        <div className="bg-white p-5 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                    <Mail size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CORREO ELECTRÓNICO</p>
                    <p className="font-semibold text-gray-800">alejandro.t@email.com</p>
                </div>
            </div>
        </div>

        <div className="bg-white p-5 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                    <Phone size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">TELÉFONO CELULAR</p>
                    <p className="font-semibold text-gray-800">+52 55 1234 5678</p>
                </div>
            </div>
        </div>

        <div className="bg-white p-5 rounded-[24px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                    <MapPin size={20} />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">DIRECCIÓN</p>
                    <p className="font-semibold text-gray-800">Av. Reforma 222, CDMX</p>
                </div>
            </div>
        </div>

        <p className="text-[10px] text-gray-400 text-center px-4 leading-tight italic">
            Para modificar tus datos personales, por favor acude a tu sucursal más cercana con una identificación oficial vigente.
        </p>
      </div>

      <button 
        onClick={onLogout}
        className="flex items-center justify-center gap-3 text-red-500 font-bold py-6 hover:bg-red-50 rounded-2xl transition-all active:scale-95"
      >
        <LogOut size={24} /> Cerrar Sesión
      </button>
    </div>
  );
};

export default Profile;
