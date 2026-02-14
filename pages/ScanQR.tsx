
import React, { useEffect, useState } from 'react';
import { AppView } from '../types';
import { ChevronLeft, QrCode, Zap, Image as ImageIcon, X } from 'lucide-react';

interface ScanQRProps {
  navigate: (view: AppView) => void;
}

const ScanQR: React.FC<ScanQRProps> = ({ navigate }) => {
  const [scanning, setScanning] = useState(true);

  return (
    <div className="h-screen bg-black flex flex-col relative overflow-hidden">
      {/* "Camera" Background */}
      <div className="absolute inset-0 opacity-40">
         <img 
           src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" 
           className="w-full h-full object-cover" 
           alt="Camera View"
         />
      </div>

      <div className="relative z-10 flex flex-col h-full p-8">
        <div className="flex justify-between items-center text-white mb-12">
          <button onClick={() => navigate(AppView.HOME)} className="p-2 bg-white/10 rounded-full backdrop-blur-md">
            <X size={24} />
          </button>
          <h1 className="font-bold text-lg">Escanear QR</h1>
          <button className="p-2 bg-white/10 rounded-full backdrop-blur-md">
            <Zap size={24} />
          </button>
        </div>

        <div className="flex-1 flex flex-center items-center justify-center">
            <div className="relative w-64 h-64">
                {/* Corners of the scanner */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-2xl"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-2xl"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-2xl"></div>
                
                {/* Animated scan line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_#3B82F6] animate-scan-line"></div>
                
                <div className="absolute inset-4 border border-white/20 rounded-xl flex items-center justify-center bg-white/5 backdrop-blur-[2px]">
                    <QrCode size={80} className="text-white opacity-20" />
                </div>
            </div>
        </div>

        <div className="text-center text-white mt-12 space-y-4">
            <p className="text-sm font-medium opacity-80">Enfoca el código QR para pagar o transferir</p>
            <div className="flex justify-center gap-6 pt-4">
                <button 
                  onClick={() => navigate(AppView.SUCCESS, { type: 'Pago QR', amount: 'S/ 25.00', target: 'Cafetería Central', origin: 'Cuenta de Ahorros' })}
                  className="flex flex-col items-center gap-2"
                >
                    <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                        <ImageIcon size={24} />
                    </div>
                    <span className="text-[10px] font-bold">Galería</span>
                </button>
                <button className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                        <QrCode size={24} />
                    </div>
                    <span className="text-[10px] font-bold">Mi QR</span>
                </button>
            </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scan-line {
            0% { top: 0; }
            50% { top: 100%; }
            100% { top: 0; }
        }
        .animate-scan-line {
            animation: scan-line 2s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default ScanQR;
