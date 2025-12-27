'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Percent, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscountModal({ isOpen, onClose }: DiscountModalProps) {
  const [mounted, setMounted] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen && mounted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, mounted]);

  // Cerrar el modal de descuento si el usuario se loguea
  useEffect(() => {
    if (user && isOpen) {
      onClose();
    }
  }, [user, isOpen, onClose]);

  const handleGetDiscount = () => {
    setShowAuthModal(true);
  };

  const handleCloseAuth = () => {
    setShowAuthModal(false);
  };

  if (!mounted || !isOpen) return null;

  return (
    <>
      {createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Content */}
            <div className="text-center">
              {/* Icon */}
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-6">
                <Percent className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¡Oferta Especial!
              </h2>

              {/* Discount Badge */}
              <div className="inline-flex items-center justify-center px-4 py-2 bg-green-100 text-green-700 rounded-full font-bold text-xl mb-6">
                <Sparkles className="w-5 h-5 mr-2" />
                10% de Descuento Adicional
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-2 text-lg">
                Crea una cuenta ahora y obtén un
              </p>
              <p className="text-gray-700 mb-6 font-semibold">
                <span className="text-2xl font-bold text-green-600">10% de descuento adicional</span>
                <br />
                en tu primera compra
              </p>

              {/* Benefits */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm text-gray-600 mb-2 font-semibold">Al crear una cuenta obtienes:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    10% de descuento adicional en tu primera compra
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Acceso a ofertas exclusivas
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    Historial de compras
                  </li>
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleGetDiscount}
                  className="w-full py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
                >
                  Crear Cuenta y Obtener Descuento
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  Continuar sin descuento
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Auth Modal - Abrir en modo registro para obtener el descuento */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={handleCloseAuth}
        initialMode="register"
      />
    </>
  );
}

