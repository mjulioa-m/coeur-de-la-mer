'use client';

import { useState, useEffect } from 'react';
import { Star, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getProductReviews, createReview, updateReview, deleteReview, getUserReview, Review } from '../lib/reviews';
import { hasUserPurchasedProduct } from '../lib/orders';
import AuthModal from './AuthModal';
import { showToast } from './Toast';

interface ReviewSectionProps {
  productId: string;
  productRating: number;
  productReviews: number;
}

export default function ReviewSection({ productId, productRating, productReviews }: ReviewSectionProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [userReview, setUserReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [checkingPurchase, setCheckingPurchase] = useState(true);

  // Calcular el rating promedio basado en las reseñas reales
  const calculatedRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : productRating;

  useEffect(() => {
    loadReviews();
  }, [productId, user]);

  async function loadReviews() {
    setLoading(true);
    setCheckingPurchase(true);
    try {
      const allReviews = await getProductReviews(productId);
      setReviews(allReviews);

      if (user) {
        // Verificar si el usuario ha comprado el producto
        const purchased = await hasUserPurchasedProduct(user.id, productId);
        setHasPurchased(purchased);

        const myReview = await getUserReview(productId, user.id);
        setUserReview(myReview);
        if (myReview) {
          setRating(myReview.rating);
          setComment(myReview.comment || '');
        }
      } else {
        setHasPurchased(false);
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
      setCheckingPurchase(false);
    }
  }

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    if (!hasPurchased) {
      showToast('Solo puedes reseñar productos que has comprado y que ya fueron entregados', 'error');
      return;
    }

    setSubmitting(true);
    try {
      if (userReview) {
        // Actualizar reseña existente
        const { error } = await updateReview(userReview.id, rating, comment);
        if (error) {
          showToast('Error al actualizar la reseña', 'error');
        } else {
          showToast('Reseña actualizada exitosamente', 'success');
          await loadReviews();
          setShowReviewForm(false);
        }
      } else {
        // Crear nueva reseña
        const { error, discountGranted } = await createReview(productId, user.id, rating, comment);
        if (error) {
          const errorMessage = error.message || 'Error al crear la reseña';
          showToast(errorMessage, 'error');
        } else {
          const message = discountGranted 
            ? '¡Reseña publicada exitosamente! Has ganado un 5% de descuento para tu próxima compra.'
            : '¡Reseña publicada exitosamente!';
          showToast(message, 'success');
          await loadReviews();
          setShowReviewForm(false);
          setComment('');
          setRating(5);
        }
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      showToast('Ocurrió un error', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async () => {
    if (!userReview || !confirm('¿Estás seguro de eliminar tu reseña?')) return;

    const { error } = await deleteReview(userReview.id);
    if (error) {
      showToast('Error al eliminar la reseña', 'error');
    } else {
      showToast('Reseña eliminada exitosamente', 'success');
      await loadReviews();
      setUserReview(null);
      setComment('');
      setRating(5);
      setShowReviewForm(false);
    }
  };

  const getUserName = (review: Review) => {
    // Si es la reseña del usuario actual, mostrar "Tú"
    if (review.user_id === user?.id) {
      return 'Tú';
    }
    
    // Si hay un nombre de usuario en la reseña, usarlo
    if (review.user_name && review.user_name.trim() !== '') {
      return review.user_name;
    }
    
    // Fallback: mostrar un nombre genérico basado en el ID
    return `Usuario ${review.user_id.slice(0, 6)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Reseñas de Clientes</h3>
          <div className="flex items-center space-x-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(calculatedRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-900">{calculatedRating.toFixed(1)}</span>
            <span className="text-gray-600">basado en {reviews.length} reseña{reviews.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>

      {/* Formulario de reseña */}
      {checkingPurchase ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Verificando...</p>
        </div>
      ) : user && hasPurchased && !userReview && !showReviewForm ? (
        <button
          onClick={() => setShowReviewForm(true)}
          className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:shadow-lg transition-all"
        >
          Escribir una Reseña
        </button>
      ) : user && !hasPurchased ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
          <p className="text-gray-700 mb-2">Para dejar una reseña, primero debes comprar este producto y que tu pedido esté entregado.</p>
          <p className="text-sm text-gray-600">Ve a tu perfil para revisar tus pedidos. Solo puedes reseñar productos de pedidos que ya han sido entregados.</p>
        </div>
      ) : null}

      {user && userReview && !showReviewForm && (
        <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-gray-900">Tu Reseña</span>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowReviewForm(true)}
                className="p-1 text-black hover:text-gray-800"
                title="Editar"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={handleDeleteReview}
                className="p-1 text-red-600 hover:text-red-700"
                title="Eliminar"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < userReview.rating
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            ))}
          </div>
          {userReview.comment && (
            <p className="text-gray-700">{userReview.comment}</p>
          )}
        </div>
      )}

      {showReviewForm && (
        <form onSubmit={handleSubmitReview} className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Calificación
            </label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  className={`${
                    rating >= value
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300 fill-gray-300'
                  } hover:text-yellow-400 transition-colors`}
                >
                  <Star className="w-8 h-8" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Comentario
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              rows={4}
              placeholder="Comparte tu experiencia con este producto..."
              required
            />
          </div>

          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 bg-black text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
            >
              {submitting ? 'Enviando...' : userReview ? 'Actualizar Reseña' : 'Publicar Reseña'}
            </button>
            {showReviewForm && (
              <button
                type="button"
                onClick={() => {
                  setShowReviewForm(false);
                  if (userReview) {
                    setRating(userReview.rating);
                    setComment(userReview.comment || '');
                  } else {
                    setRating(5);
                    setComment('');
                  }
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
            )}
          </div>

          {!user && (
            <p className="text-sm text-gray-600 text-center">
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="text-black hover:text-gray-800 font-semibold underline"
              >
                Inicia sesión
              </button>{' '}
              para dejar una reseña
            </p>
          )}
        </form>
      )}

      {/* Lista de reseñas */}
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando reseñas...</p>
        </div>
      ) : reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{getUserName(review)}</h4>
                    {review.user_id === user?.id && (
                      <span className="px-2 py-0.5 bg-stone-100 text-black text-xs font-semibold rounded">
                        Tu reseña
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-200 text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </div>
              {review.comment && (
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600">Aún no hay reseñas para este producto. ¡Sé el primero en opinar!</p>
        </div>
      )}

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

