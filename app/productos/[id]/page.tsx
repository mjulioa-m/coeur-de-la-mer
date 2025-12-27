'use client';

import Image from 'next/image';
import { useCart } from '../../context/CartContext';
import { Star, ShoppingCart, Truck, Shield, Check, Heart, ArrowLeft, ZoomIn } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import ProductCard from '../../components/ProductCard';
import { getProductById, getProductsByCategory } from '../../lib/products';
import { Product } from '../../types/product';
import ReviewSection from '../../components/ReviewSection';
import { formatCurrency } from '../../lib/utils';

export default function ProductPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'reviews'>('description');

  // Verificar si hay un parámetro tab en la URL
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'reviews') {
      setActiveTab('reviews');
    }
  }, [searchParams]);

  useEffect(() => {
    async function loadProduct() {
      if (!params.id || typeof params.id !== 'string') return;
      
      try {
        const productData = await getProductById(params.id);
        if (productData) {
          setProduct(productData);
          setSelectedColor(productData.colors?.[0] || '');
          
          // Cargar productos relacionados
          const related = await getProductsByCategory(productData.category);
          setRelatedProducts(
            related.filter((p) => p.id !== productData.id).slice(0, 4)
          );
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando producto...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Producto no encontrado</h2>
          <Link
            href="/productos"
            className="text-black hover:text-gray-800 font-medium"
          >
            Volver a Productos
          </Link>
        </div>
      </div>
    );
  }

  const productImages = product.images || [product.image];

  const handleAddToCart = () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setTimeout(() => setIsAdding(false), 500);
  };

  // Mock reviews
  const mockReviews = [
    {
      id: 1,
      name: 'María González',
      rating: 5,
      date: 'Hace 2 días',
      comment: '¡Increíble producto! La calidad es excepcional y el resultado es perfecto. Definitivamente lo recomiendo.',
      verified: true,
    },
    {
      id: 2,
      name: 'Ana Martínez',
      rating: 5,
      date: 'Hace 1 semana',
      comment: 'Superó mis expectativas. El color es exactamente como se ve en la foto y dura todo el día.',
      verified: true,
    },
    {
      id: 3,
      name: 'Laura Sánchez',
      rating: 4,
      date: 'Hace 2 semanas',
      comment: 'Muy buen producto, aunque esperaba un poco más de pigmentación. En general estoy satisfecha.',
      verified: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-black transition-colors">
              Inicio
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/productos" className="text-gray-500 hover:text-rose-600 transition-colors">
              Productos
            </Link>
            <span className="text-gray-400">/</span>
            <Link href={`/productos?category=${product.category}`} className="text-gray-500 hover:text-rose-600 transition-colors">
              {product.category}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/productos"
          className="inline-flex items-center text-gray-600 hover:text-black mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Volver a Productos
        </Link>

        {/* Main Product Section */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square bg-gradient-to-br from-stone-50 to-amber-50 rounded-xl overflow-hidden group">
                <Image
                  src={productImages[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
                  aria-label="Agregar a favoritos"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? 'fill-black text-black' : 'text-gray-700'
                    } transition-colors`}
                  />
                </button>
              </div>

              {/* Thumbnail Images */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? 'border-black ring-2 ring-stone-200'
                          : 'border-gray-200 hover:border-rose-300'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} vista ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 25vw, 12.5vw"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Category & Tags */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500 font-medium">{product.category}</span>
                <div className="flex gap-2">
                  {product.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        tag === 'Bestseller'
                          ? 'bg-black text-white'
                          : tag === 'Nuevo'
                          ? 'bg-green-500 text-white'
                          : 'bg-yellow-400 text-gray-900'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 font-medium">
                  {product.rating} ({product.reviews} reseñas)
                </span>
                <span className="text-sm text-gray-500">|</span>
                <span className="text-sm text-green-600 font-semibold">En Stock</span>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <span className="text-5xl font-bold text-gray-900">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                      <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    </>
                  )}
                </div>
                {product.originalPrice && product.originalPrice > product.price && (
                  <p className="text-sm text-gray-600 mt-2">
                    Ahorras {formatCurrency(product.originalPrice - product.price)}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                {product.description}
              </p>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Color: <span className="text-black font-normal">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-5 py-2.5 rounded-lg border-2 transition-all font-medium ${
                          selectedColor === color
                            ? 'border-black bg-stone-100 text-black shadow-md'
                            : 'border-gray-200 hover:border-rose-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Cantidad
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-black hover:bg-stone-100 transition-colors flex items-center justify-center font-semibold text-lg"
                  >
                    -
                  </button>
                  <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-black hover:bg-stone-100 transition-colors flex items-center justify-center font-semibold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`${
                  isAdding ? 'scale-95' : 'scale-100'
                } w-full py-4 bg-black text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed mb-4 text-lg`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{isAdding ? 'Agregando...' : 'Agregar al Carrito'}</span>
              </button>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Envío Gratis</p>
                    <p className="text-xs text-gray-600">En compras +$50</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-rose-600" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Garantía</p>
                    <p className="text-xs text-gray-600">30 días de devolución</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="border-b border-gray-200">
            <div className="flex">
              {[
                { id: 'description', label: 'Descripción' },
                { id: 'features', label: 'Características' },
                { id: 'reviews', label: `Reseñas (${product.reviews})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-6 py-4 font-semibold transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Descripción del Producto</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {product.longDescription || product.description}
                  </p>
                </div>
                {product.howToUse && (
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Cómo Usar</h4>
                    <p className="text-gray-700 leading-relaxed">{product.howToUse}</p>
                  </div>
                )}
                {product.ingredients && (
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Ingredientes</h4>
                    <p className="text-gray-700 leading-relaxed">{product.ingredients}</p>
                  </div>
                )}
                {(product.weight || product.dimensions) && (
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    {product.weight && (
                      <div>
                        <span className="text-sm text-gray-600">Peso:</span>
                        <p className="font-semibold text-gray-900">{product.weight}</p>
                      </div>
                    )}
                    {product.dimensions && (
                      <div>
                        <span className="text-sm text-gray-600">Dimensiones:</span>
                        <p className="font-semibold text-gray-900">{product.dimensions}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-6">
                {product.features && product.features.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Características</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.benefits && product.benefits.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Beneficios</h3>
                    <ul className="space-y-3">
                      {product.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <ReviewSection
                productId={product.id}
                productRating={product.rating}
                productReviews={product.reviews}
              />
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Productos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
