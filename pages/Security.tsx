
import React, { useState } from 'react';
import { AppView } from '../types';
import { ChevronLeft, Fingerprint, Shield, ChevronRight, RefreshCw, AlertCircle } from 'lucide-react';

interface SecurityProps {
  navigate: (view: AppView) => void;
}

const Security: React.FC<SecurityProps> = ({ navigate }) => {
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(AppView.HOME)} className="text-gray-900 p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Seguridad</h1>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ACCESO Y AUTENTICACIÓN</p>
          <button className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50 group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <RefreshCw size={20} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">Cambiar contraseña</p>
                <p className="text-xs text-gray-400">Actualiza tu clave de acceso</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-500" />
          </button>
          
          <div className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <Fingerprint size={20} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">Biometría</p>
                <p className="text-xs text-gray-400">Face ID / Huella digital</p>
              </div>
            </div>
            <button 
              onClick={() => setBiometricsEnabled(!biometricsEnabled)}
              className={`w-12 h-6 rounded-full relative shadow-inner transition-colors duration-200 ${biometricsEnabled ? 'bg-blue-600' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-200 ${biometricsEnabled ? 'right-0.5' : 'left-0.5'}`}></div>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">TRANSACCIONES</p>
          <button className="w-full bg-white p-5 rounded-[20px] flex items-center justify-between shadow-sm border border-gray-50 group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                <Shield size={20} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">Token Digital</p>
                <p className="text-xs text-gray-400">Gestionar y sincronizar</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-500" />
          </button>
        </div>

        <div className="bg-amber-50 p-6 rounded-[24px] flex gap-4 border border-amber-100 shadow-sm">
            <AlertCircle className="text-amber-600 shrink-0" size={24} />
            <div className="space-y-1">
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wide">Política de sesión única</p>
                <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                    Por tu seguridad, solo permitimos una sesión activa por usuario. Si inicias sesión en un nuevo dispositivo, la sesión anterior se cerrará automáticamente.
                </p>
            </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-[24px] flex gap-4">
            <Shield className="text-blue-600 shrink-0" size={24} />
            <p className="text-xs text-blue-800 leading-relaxed font-medium">
                Tu seguridad es nuestra prioridad. Nunca compartas tus contraseñas o token digital con nadie. El personal del banco nunca te solicitará estos datos por teléfono o correo.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Security;
