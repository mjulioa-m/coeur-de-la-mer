'use client';

import Link from 'next/link';
import ProductCard from './components/ProductCard';
import { Sparkles, Star, Truck, Shield, Heart, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getAllProducts } from './lib/products';
import { Product } from './types/product';
import { useAuth } from './context/AuthContext';
import DiscountModal from './components/DiscountModal';
import VolumeDiscountModal from './components/VolumeDiscountModal';
import { useVolumeDiscount } from './hooks/useVolumeDiscount';

const CAROUSEL_IMAGES = [
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&q=80',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1920&q=80',
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { showModal: showVolumeDiscountModal, setShowModal: setShowVolumeDiscountModal } = useVolumeDiscount(user?.id);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const productsData = await getAllProducts();
        setProducts(productsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);


  // Mostrar modal de descuento si el usuario no está logueado (siempre que se refresque)
  useEffect(() => {
    if (!authLoading && !user) {
      // Esperar un poco antes de mostrar el modal para mejor UX
      const timer = setTimeout(() => {
        setShowDiscountModal(true);
      }, 2000); // Mostrar después de 2 segundos

      return () => clearTimeout(timer);
    } else if (user) {
      // Cerrar el modal si el usuario se loguea
      setShowDiscountModal(false);
    }
  }, [user, authLoading]);

  const featuredProducts = products.slice(0, 4);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Carousel Background Images */}
        <div className="absolute inset-0">
          {CAROUSEL_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
              }}
            >
              {/* Overlay rosado para legibilidad del texto */}
              <div className="absolute inset-0 bg-pink-900/50"></div>
            </div>
          ))}
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all"
          aria-label="Siguiente imagen"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {CAROUSEL_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Ir a la imagen ${index + 1}`}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 z-10">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-white drop-shadow-lg">
                El arte de ser tú
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 mb-8 max-w-3xl mx-auto drop-shadow-md">
            Maquillaje de alta gama diseñado para elevar tu esencia natural. Descubre estándares profesionales en cada aplicación.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/productos"
                className="inline-flex items-center justify-center px-8 py-4 bg-black text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Explorar Productos
                <Sparkles className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/productos"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-full border-2 border-stone-300 hover:border-black shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Ver Ofertas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-4">
                <Truck className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Envío Gratis</h3>
              <p className="text-sm text-gray-600">En compras superiores a $250.000</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Garantía de Calidad</h3>
              <p className="text-sm text-gray-600">Productos 100% originales</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-4">
                <Star className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Calidad Premium</h3>
              <p className="text-sm text-gray-600">Ingredientes de primera calidad</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-4">
                <Heart className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Distribuidor Oficial</h3>
              <p className="text-sm text-gray-600">Distribuidores oficiales de alta gama.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Productos Destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Nuestra selección especial de productos más populares
            </p>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando productos...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link
                  href="/productos"
                  className="inline-flex items-center px-8 py-3 bg-black text-white font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Ver Todos los Productos
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No hay productos destacados disponibles</p>
            </div>
          )}
        </div>
      </section>

      {/* Review Discount Banner */}
      <section className="py-12 bg-gradient-to-r from-pink-50 via-rose-50 to-pink-100 border-y border-pink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  ¡Reseña y Gana!
                </h3>
                <p className="text-gray-700 text-lg">
                  Reseña los productos que has comprado y recibe un <span className="font-bold text-pink-600">5% de descuento</span> en tu siguiente compra.
                  <span className="font-semibold"> Si sigues reseñando, seguirás teniendo el descuento.</span>
                </p>
              </div>
            </div>
            <Link
              href="/productos"
              className="px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors shadow-md hover:shadow-lg whitespace-nowrap"
            >
              Ver Productos
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-stone-200 via-stone-100 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
            Contáctanos
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            ¿Tienes alguna pregunta? Estamos aquí para ayudarte
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-semibold rounded-full hover:bg-[#20BA5A] transition-colors shadow-lg hover:shadow-xl"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Enviar mensaje por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Discount Modal */}
      <DiscountModal
        isOpen={showDiscountModal}
        onClose={() => setShowDiscountModal(false)}
      />

      {/* Volume Discount Modal */}
      <VolumeDiscountModal
        isOpen={showVolumeDiscountModal}
        onClose={() => setShowVolumeDiscountModal(false)}
      />
    </div>
  );
}
