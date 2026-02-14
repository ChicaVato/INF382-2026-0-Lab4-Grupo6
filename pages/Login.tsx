
import React from 'react';
import { Eye, Smartphone, Tag, Shield, AlertCircle, Landmark } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen p-8 flex flex-col justify-between bg-white">
      <div className="flex flex-col items-center mt-12">
        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white mb-6">
          <Landmark size={40} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Banca Digital</h1>
        <p className="text-gray-500 text-sm text-center">Ingresa tus credenciales para acceder a tu cuenta</p>
      </div>

      <div className="flex-1 mt-12 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">DNI / Documento de Identidad</label>
          <input 
            type="text" 
            placeholder="Ingresa tu DNI" 
            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Contraseña</label>
          <div className="relative">
            <input 
              type="password" 
              placeholder="Ingresa tu contraseña" 
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Eye size={20} />
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">¿Olvidaste tu contraseña?</button>
        </div>

        <button 
          onClick={onLogin}
          className="w-full py-4 bg-black text-white rounded-2xl font-bold text-lg shadow-xl shadow-gray-200 active:scale-[0.98] transition-all hover:bg-gray-900"
        >
          Iniciar Sesión
        </button>

        <div className="pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">¿No tienes una cuenta? <button className="text-blue-600 font-bold hover:underline">Regístrate aquí</button></p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-12">
        <div className="flex flex-col items-center gap-2 cursor-pointer group">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <Smartphone size={20} />
          </div>
          <span className="text-[10px] text-gray-500 text-center font-medium">Yape/Plin</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer group">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <Tag size={20} />
          </div>
          <span className="text-[10px] text-gray-500 text-center font-medium">Promociones</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer group">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <Shield size={20} />
          </div>
          <span className="text-[10px] text-gray-500 text-center font-medium">Token digital</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer group">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <AlertCircle size={20} />
          </div>
          <span className="text-[10px] text-gray-500 text-center font-medium">Bloqueo de tarjeta</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
