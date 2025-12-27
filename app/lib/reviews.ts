import { supabase } from './supabase';
import { hasUserPurchasedProduct } from './orders';
import { grantReviewDiscount } from './discounts';

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
  user_name?: string; // Nombre del usuario que hizo la reseña
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  // Primero obtener las reseñas
  const { data: reviews, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }

  if (!reviews || reviews.length === 0) {
    return [];
  }

  // Obtener los IDs únicos de usuarios
  const userIds = [...new Set(reviews.map((r: any) => r.user_id))];

  // Crear un mapa de user_id -> name
  const nameMap = new Map<string, string>();

  // Obtener los nombres usando la función RPC que busca en user_profiles y auth.users
  if (userIds.length > 0) {
    try {
      const { data: userNames, error: rpcError } = await supabase
        .rpc('get_user_names', { user_ids: userIds });

      if (rpcError) {
        console.error('Error fetching user names via RPC:', rpcError);
        
        // Fallback: consultar directamente user_profiles (sin .single())
        const { data: profiles, error: profilesError } = await supabase
          .from('user_profiles')
          .select('id, name')
          .in('id', userIds);

        if (profilesError && profilesError.code !== 'PGRST116') {
          console.error('Error fetching user profiles:', profilesError);
        } else if (profiles && Array.isArray(profiles)) {
          profiles.forEach((profile: any) => {
            if (profile && profile.id && profile.name && profile.name.trim() !== '') {
              nameMap.set(profile.id, profile.name);
            }
          });
        }
      } else if (userNames && Array.isArray(userNames)) {
        // Usar los datos de la función RPC
        userNames.forEach((item: any) => {
          if (item && item.user_id && item.user_name && item.user_name.trim() !== '' && item.user_name !== 'Usuario') {
            nameMap.set(item.user_id, item.user_name);
          }
        });
      }
    } catch (error) {
      console.error('Error in get_user_names RPC:', error);
      // Fallback: consultar directamente user_profiles
      try {
        const { data: profiles, error: profilesError } = await supabase
          .from('user_profiles')
          .select('id, name')
          .in('id', userIds);

        if (!profilesError && profiles && Array.isArray(profiles)) {
          profiles.forEach((profile: any) => {
            if (profile && profile.id && profile.name && profile.name.trim() !== '') {
              nameMap.set(profile.id, profile.name);
            }
          });
        }
      } catch (fallbackError) {
        console.error('Error in fallback query:', fallbackError);
      }
    }
  }

  // Mapear las reseñas con los nombres
  const reviewsWithNames = reviews.map((review: any) => {
    const userName = nameMap.get(review.user_id);
    return {
      ...review,
      user_name: userName || undefined, // undefined si no hay nombre, para que el componente use el fallback
    };
  });

  return reviewsWithNames;
}

export async function createReview(
  productId: string,
  userId: string,
  rating: number,
  comment: string
): Promise<{ error: any; discountGranted?: boolean }> {
  // Verificar que el usuario haya comprado el producto y que esté entregado
  const purchased = await hasUserPurchasedProduct(userId, productId);
  if (!purchased) {
    return { 
      error: { 
        message: 'Solo puedes reseñar productos que has comprado y que ya fueron entregados',
        code: 'REVIEW_NOT_ALLOWED'
      } 
    };
  }

  const { error } = await supabase
    .from('reviews')
    .insert({
      product_id: productId,
      user_id: userId,
      rating,
      comment: comment || null,
    });

  if (error) {
    return { error };
  }

  // Otorgar descuento del 5% por reseñar (si no tiene uno ya activo)
  let discountGranted = false;
  try {
    const { error: discountError, data } = await grantReviewDiscount(userId);
    if (!discountError && data) {
      discountGranted = true;
    }
  } catch (discountError) {
    // No fallar la creación de la reseña si hay error al otorgar el descuento
    console.error('Error granting review discount:', discountError);
  }

  return { error: null, discountGranted };
}

export async function updateReview(
  reviewId: string,
  rating: number,
  comment: string
): Promise<{ error: any }> {
  const { error } = await supabase
    .from('reviews')
    .update({
      rating,
      comment: comment || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', reviewId);

  return { error };
}

export async function deleteReview(reviewId: string): Promise<{ error: any }> {
  const { error } = await supabase
    .from('reviews')
    .delete()
    .eq('id', reviewId);

  return { error };
}

export async function getUserReview(
  productId: string,
  userId: string
): Promise<Review | null> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_id', productId)
    .eq('user_id', userId)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

