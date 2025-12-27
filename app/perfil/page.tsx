'use client';

import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../lib/utils';
import { useEffect, useState } from 'react';
import { getUserOrders, Order } from '../lib/orders';
import { Package, Calendar, DollarSign, Truck, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import AuthModal from '../components/AuthModal';
import VolumeDiscountModal from '../components/VolumeDiscountModal';
import { useVolumeDiscount } from '../hooks/useVolumeDiscount';

import OrderTracking from '../components/OrderTracking';

const statusLabels: Record<string, string> = {
  pendiente: 'Pendiente',
  pagado: 'Pagado',
  en_bodega: 'En Bodega',
  en_camino: 'En Camino',
  entregado: 'Entregado',
  cancelled: 'Cancelado',
};

const statusColors: Record<string, string> = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  pagado: 'bg-blue-100 text-blue-800',
  en_bodega: 'bg-indigo-100 text-indigo-800',
  en_camino: 'bg-purple-100 text-purple-800',
  entregado: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function PerfilPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { showModal: showVolumeDiscountModal, setShowModal: setShowVolumeDiscountModal } = useVolumeDiscount(user?.id);

  useEffect(() => {
    if (user && !authLoading) {
      loadOrders();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  async function loadOrders() {
    if (!user) return;

    setLoading(true);
    try {
      const userOrders = await getUserOrders(user.id);
      setOrders(userOrders);
      
      // Después de cargar órdenes, verificar si hay un nuevo descuento de volumen
      // (puede haberse otorgado después de que un pedido se marcó como entregado)
      if (userOrders.some(order => order.status === 'entregado')) {
        // Disparar evento para que el hook verifique el descuento
        window.dispatchEvent(new Event('volumeDiscountGranted'));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-4">
          <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Acceso Requerido</h2>
          <p className="text-gray-600 mb-8">
            Por favor, inicia sesión para ver tu perfil e historial de compras
          </p>
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="px-8 py-4 bg-black text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Iniciar Sesión
          </button>
        </div>
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </div>
    );
  }

  const userName = user.user_metadata?.name || user.email?.split('@')[0] || 'Usuario';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mi Perfil</h1>
          <p className="text-gray-600">Bienvenido, {userName}</p>
          <p className="text-sm text-gray-500 mt-1">{user.email}</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total de Pedidos</p>
                <p className="text-3xl font-bold text-gray-900">{orders.length}</p>
              </div>
              <Package className="w-12 h-12 text-black" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Gastado</p>
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(orders.reduce((sum, order) => {
                    const orderTotal = parseFloat(order.total.toString()) + parseFloat(order.shipping.toString());
                    return sum + orderTotal;
                  }, 0))}
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pedidos Pendientes</p>
                <p className="text-3xl font-bold text-gray-900">
                  {orders.filter((o) => o.status !== 'entregado' && o.status !== 'cancelled').length}
                </p>
              </div>
              <Truck className="w-12 h-12 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Historial de Pedidos */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Historial de Pedidos</h2>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No tienes pedidos aún</h3>
              <p className="text-gray-600 mb-8">Explora nuestros productos y realiza tu primera compra</p>
              <Link
                href="/productos"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Ver Productos
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-xl p-6 hover:border-stone-300 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Pedido #{order.id.toUpperCase()}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || statusColors.pending}`}
                        >
                          {statusLabels[order.status] || order.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(order.created_at).toLocaleDateString('es-ES', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Package className="w-4 h-4" />
                          <span>{order.order_items?.length || 0} producto(s)</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCurrency(parseFloat(order.total.toString()) + parseFloat(order.shipping.toString()))}
                      </p>
                      {order.discount_amount && order.discount_amount > 0 && (
                        <p className="text-sm text-green-600 font-semibold">
                          Descuento aplicado: -{formatCurrency(parseFloat(order.discount_amount.toString()))}
                          {order.discount_percentage && ` (${order.discount_percentage}%)`}
                        </p>
                      )}
                      <p className="text-sm text-gray-600">
                        Envío: {formatCurrency(parseFloat(order.shipping.toString()))}
                      </p>
                    </div>
                  </div>

                  {/* Seguimiento del pedido */}
                  <div className="border-t border-gray-200 pt-6 mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-4">Seguimiento del Pedido</h4>
                    <OrderTracking status={order.status} />
                  </div>

                  {/* Items del pedido */}
                  {order.order_items && order.order_items.length > 0 && (
                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Productos</h4>
                      <div className="space-y-3">
                        {order.order_items.map((item: any) => (
                          <div key={item.id} className="flex items-center space-x-4">
                            {item.product?.image && (
                              <div className="relative w-16 h-16 bg-gradient-to-br from-stone-50 to-amber-50 rounded-lg overflow-hidden flex-shrink-0">
                                <Image
                                  src={item.product.image}
                                  alt={item.product.name || 'Producto'}
                                  fill
                                  className="object-cover"
                                  sizes="64px"
                                />
                              </div>
                            )}
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                {item.product?.name || 'Producto'}
                              </p>
                              <p className="text-sm text-gray-600">
                                Cantidad: {item.quantity} × {formatCurrency(parseFloat(item.price.toString()))}
                              </p>
                            </div>
                            <div className="flex items-center space-x-4">
                              <p className="font-semibold text-gray-900">
                                {formatCurrency(parseFloat(item.price.toString()) * item.quantity)}
                              </p>
                              <Link
                                href={`/productos/${item.product_id}?tab=reviews`}
                                className="flex items-center space-x-1 px-3 py-1.5 bg-black text-white text-sm font-semibold rounded-lg hover:shadow-md transition-all"
                                title="Dejar una reseña"
                              >
                                <Star className="w-4 h-4" />
                                <span>Reseñar</span>
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <VolumeDiscountModal 
          isOpen={showVolumeDiscountModal} 
          onClose={() => setShowVolumeDiscountModal(false)} 
        />
      </div>
    </div>
  );
}

