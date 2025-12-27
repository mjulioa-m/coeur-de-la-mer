'use client';

import { createPortal } from 'react-dom';
import { X, Gift } from 'lucide-react';
import { useEffect, useState } from 'react';

interface VolumeDiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VolumeDiscountModal({ isOpen, onClose }: VolumeDiscountModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slide-in-right">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Content */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
            <Gift className="w-8 h-8 text-pink-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¡Felicitaciones!
          </h2>
          
          <p className="text-lg text-gray-700 mb-6">
            Has alcanzado un nuevo hito en tus compras. Has ganado un <span className="font-bold text-pink-600">10% de descuento</span> en tu próxima compra por ser un cliente fiel.
          </p>
          
          <p className="text-sm text-gray-600 mb-6">
            Este descuento estará disponible hasta que lo uses o expire. ¡Aprovecha esta oferta especial!
          </p>

          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700 transition-colors shadow-lg hover:shadow-xl"
          >
            ¡Genial, gracias!
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

