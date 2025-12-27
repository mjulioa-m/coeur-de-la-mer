'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../types/product';
import { formatCurrency } from '../lib/utils';
import Image from 'next/image';

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function UpsellModal({ 
  isOpen, 
  onClose, 
  onContinue, 
  products,
  onAddToCart 
}: UpsellModalProps) {
  const [mounted, setMounted] = useState(false);
  const [addingProducts, setAddingProducts] = useState<Set<string>>(new Set());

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

  const handleAddProduct = async (product: Product) => {
    setAddingProducts(prev => new Set(prev).add(product.id));
    onAddToCart(product);
    setTimeout(() => {
      setAddingProducts(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 500);
  };

  if (!mounted || !isOpen) return null;

  const hasDiscount = (product: Product) => 
    product.originalPrice && product.originalPrice > product.price;
  const getDiscountPercentage = (product: Product) => 
    hasDiscount(product) 
      ? Math.round((1 - product.price / product.originalPrice!) * 100) 
      : 0;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-8 transform transition-all max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          aria-label="Cerrar"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            ¿Te gustaría agregar algo más?
          </h2>
          <p className="text-gray-600">
            Estos productos podrían interesarte antes de finalizar tu compra
          </p>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="border border-gray-200 rounded-xl p-4 hover:border-black transition-colors"
              >
                {/* Product Image */}
                <div className="relative w-full h-48 bg-gradient-to-br from-stone-50 to-amber-50 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {hasDiscount(product) && (
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                        -{getDiscountPercentage(product)}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-gray-900">
                      {formatCurrency(product.price)}
                    </span>
                    {hasDiscount(product) && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatCurrency(product.originalPrice!)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Add Button */}
                <button
                  onClick={() => handleAddProduct(product)}
                  disabled={addingProducts.has(product.id) || !product.inStock}
                  className={`w-full py-2.5 px-4 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                    addingProducts.has(product.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-black text-white hover:bg-gray-800'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {addingProducts.has(product.id) ? (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>¡Agregado!</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Agregar al Carrito</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-600">
            No hay productos recomendados disponibles
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={onContinue}
            className="flex-1 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
          >
            Continuar con mi Compra
          </button>
          <button
            onClick={onClose}
            className="px-6 py-4 text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

