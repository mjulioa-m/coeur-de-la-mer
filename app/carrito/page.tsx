'use client';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createOrder } from '../lib/orders';
import { useRouter } from 'next/navigation';
import { showToast } from '../components/Toast';
import { formatCurrency } from '../lib/utils';
import { getRecommendedProducts } from '../lib/products';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import DiscountModal from '../components/DiscountModal';
import UpsellModal from '../components/UpsellModal';
import { getUserActiveDiscount, applyDiscount, markDiscountAsUsed } from '../lib/discounts';

export default function CarritoPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart, addToCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loadingRecommended, setLoadingRecommended] = useState(true);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [userDiscount, setUserDiscount] = useState<{ discount_percentage: number; discount_id?: string } | null>(null);
  const [showUpsellModal, setShowUpsellModal] = useState(false);
  const [upsellProducts, setUpsellProducts] = useState<Product[]>([]);

  // Cargar productos recomendados
  useEffect(() => {
    const loadRecommendedProducts = async () => {
      try {
        const excludeIds = cart.map(item => item.id);
        const products = await getRecommendedProducts(excludeIds, 3);
        setRecommendedProducts(products);
      } catch (error) {
        console.error('Error loading recommended products:', error);
      } finally {
        setLoadingRecommended(false);
      }
    };

    if (cart.length > 0) {
      loadRecommendedProducts();
    }
  }, [cart]);

  // Cargar descuento del usuario si está logueado (solo si no ha sido usado)
  useEffect(() => {
    const loadUserDiscount = async () => {
      if (user) {
        try {
          const discount = await getUserActiveDiscount(user.id);
          if (discount && discount.discount_percentage) {
            setUserDiscount({ 
              discount_percentage: discount.discount_percentage,
              discount_id: discount.id 
            });
          } else {
            setUserDiscount(null);
          }
        } catch (error) {
          console.error('Error loading user discount:', error);
          setUserDiscount(null);
        }
      } else {
        setUserDiscount(null);
      }
    };

    loadUserDiscount();
  }, [user]);

  // Mostrar modal de descuento si el usuario no está logueado y tiene productos en el carrito (siempre que se refresque)
  useEffect(() => {
    if (!authLoading && !user && cart.length > 0) {
      const timer = setTimeout(() => {
        setShowDiscountModal(true);
      }, 1500); // Mostrar después de 1.5 segundos

      return () => clearTimeout(timer);
    } else if (user) {
      // Cerrar el modal si el usuario se loguea
      setShowDiscountModal(false);
    }
  }, [user, authLoading, cart.length]);

  const handleCheckoutClick = async () => {
    if (!user) {
      showToast('Por favor, inicia sesión para completar tu compra', 'warning');
      return;
    }

    // Cargar productos de upsell antes de mostrar el modal
    try {
      const excludeIds = cart.map(item => item.id);
      const upsell = await getRecommendedProducts(excludeIds, 2);
      setUpsellProducts(upsell);
      
      if (upsell.length > 0) {
        setShowUpsellModal(true);
      } else {
        // Si no hay productos de upsell, proceder directamente al checkout
        handleFinalCheckout();
      }
    } catch (error) {
      console.error('Error loading upsell products:', error);
      // Si hay error, proceder directamente al checkout
      handleFinalCheckout();
    }
  };

  const handleFinalCheckout = async () => {
    if (!user) {
      showToast('Por favor, inicia sesión para completar tu compra', 'warning');
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError('');
    setShowUpsellModal(false); // Cerrar el modal de upsell

    try {
      const total = getTotalPrice();
      
      // Aplicar descuento del usuario si existe
      const discountAmount = userDiscount 
        ? total * (userDiscount.discount_percentage / 100)
        : 0;
      const subtotalWithDiscount = total - discountAmount;
      
      // El shipping se calcula sobre el subtotal con descuento aplicado (solo informativo)
      const shipping = subtotalWithDiscount > 250000 ? 0 : 10000;
      const finalTotal = subtotalWithDiscount + shipping;

      // Crear el pedido con el descuento aplicado
      // El total que se guarda es el subtotal CON descuento aplicado
      // El shipping no se guarda, solo es informativo (pasamos 0)
      const { data: order, error } = await createOrder(
        user.id,
        cart,
        subtotalWithDiscount, // Subtotal con descuento aplicado
        0, // shipping no se guarda, solo es informativo
        null, // shippingAddress - se puede agregar después
        'demo', // paymentMethod - se puede agregar después
        discountAmount > 0 ? discountAmount : undefined, // discount_amount
        userDiscount ? userDiscount.discount_percentage : undefined, // discount_percentage
        userDiscount?.discount_id // discount_id para marcarlo como usado
      );

      if (error) {
        setCheckoutError('Error al procesar el pedido. Por favor, intenta de nuevo.');
        console.error('Error creating order:', error);
      } else {
        // Marcar el descuento como usado si se aplicó
        if (userDiscount?.discount_id && user.id) {
          try {
            const marked = await markDiscountAsUsed(userDiscount.discount_id, user.id);
            if (marked) {
              console.log('Descuento marcado como usado');
              // Recargar el descuento para verificar que ya no esté disponible
              const updatedDiscount = await getUserActiveDiscount(user.id);
              if (!updatedDiscount) {
                setUserDiscount(null);
              }
            }
          } catch (discountError) {
            console.error('Error marcando descuento como usado:', discountError);
            // No fallar la compra si hay error marcando el descuento
          }
        } else {
          // Limpiar el descuento del estado local si no se aplicó
          setUserDiscount(null);
        }

        // Enviar mensaje a WhatsApp con el número de pedido
        if (order?.id) {
          const whatsappMessage = `Hola, acabo de realizar una compra.\n\nNúmero de pedido: ${order.id}\n\nNecesito hacer seguimiento del pago y la entrega de productos.`;
          const encodedMessage = encodeURIComponent(whatsappMessage);
          const whatsappUrl = `https://wa.me/1234567890?text=${encodedMessage}`;
          
          // Abrir WhatsApp en una nueva ventana después de un breve delay para permitir que se procese la compra
          setTimeout(() => {
            window.open(whatsappUrl, '_blank');
          }, 500);
        }

        await clearCart();
        showToast('¡Gracias por tu compra! Tu pedido ha sido registrado.', 'success');
        router.push('/perfil');
      }
    } catch (error: any) {
      setCheckoutError('Ocurrió un error inesperado. Por favor, intenta de nuevo.');
      console.error('Checkout error:', error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-8">Agrega algunos productos increíbles a tu carrito</p>
          <Link
            href="/productos"
            className="inline-flex items-center px-8 py-4 bg-black text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Explorar Productos
          </Link>
        </div>
      </div>
    );
  }

  const total = getTotalPrice();
  
  // Aplicar descuento del usuario si existe
  const discountAmount = userDiscount 
    ? total * (userDiscount.discount_percentage / 100)
    : 0;
  const subtotalWithDiscount = total - discountAmount;
  
  // El shipping se calcula sobre el subtotal con descuento aplicado
  const shipping = subtotalWithDiscount > 250000 ? 0 : 10000; // Informativo solamente
  const finalTotal = subtotalWithDiscount + shipping;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/productos"
            className="inline-flex items-center text-gray-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continuar Comprando
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Carrito de Compras ({cart.length})
                </h2>
                <button
                  onClick={clearCart}
                  className="text-sm text-black hover:text-gray-800 font-medium"
                >
                  Vaciar Carrito
                </button>
              </div>

              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-4 p-4 border border-gray-200 rounded-xl hover:border-stone-300 transition-colors"
                  >
                    <div className="relative w-full sm:w-24 h-24 bg-gradient-to-br from-stone-50 to-amber-50 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-gray-200 hover:border-black hover:bg-stone-100 transition-colors flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-gray-200 hover:border-black hover:bg-stone-100 transition-colors flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                      {/* Subtotal */}
                      <div className="text-right">
                        <p className="font-bold text-gray-900">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumen del Pedido</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                {userDiscount && discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="font-semibold">
                      Descuento ({userDiscount.discount_percentage}%)
                    </span>
                    <span className="font-bold">-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-semibold">Gratis</span>
                    ) : (
                      formatCurrency(shipping)
                    )}
                  </span>
                </div>
                {subtotalWithDiscount < 250000 && (
                  <p className="text-sm text-black">
                    Agrega {formatCurrency(Math.ceil(250000 - subtotalWithDiscount))} más para envío gratis
                  </p>
                )}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{formatCurrency(finalTotal)}</span>
                  </div>
                </div>
              </div>

              {checkoutError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {checkoutError}
                </div>
              )}
              {!user && (
                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-lg text-sm">
                  <Link href="/" className="underline font-semibold">
                    Inicia sesión
                  </Link>{' '}
                  para guardar tu pedido y acceder a tu historial de compras.
                </div>
              )}
              <button
                onClick={handleCheckoutClick}
                disabled={isCheckingOut || !user}
                className="w-full py-4 bg-black text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                {isCheckingOut ? 'Procesando...' : user ? 'Finalizar Compra' : 'Inicia Sesión para Comprar'}
              </button>

              <Link
                href="/productos"
                className="block w-full text-center py-3 text-gray-700 hover:text-black transition-colors font-medium"
              >
                Continuar Comprando
              </Link>
            </div>
          </div>
        </div>

        {/* Recommended Products Section */}
        {recommendedProducts.length > 0 && (
          <div className="mt-8">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Productos que te pueden interesar
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Discount Modal */}
        <DiscountModal 
          isOpen={showDiscountModal} 
          onClose={() => setShowDiscountModal(false)} 
        />

        {/* Upsell Modal */}
        <UpsellModal
          isOpen={showUpsellModal}
          onClose={() => setShowUpsellModal(false)}
          onContinue={handleFinalCheckout}
          products={upsellProducts}
          onAddToCart={(product) => {
            addToCart(product);
            showToast(`${product.name} agregado al carrito`, 'success');
          }}
        />
      </div>
    </div>
  );
}

