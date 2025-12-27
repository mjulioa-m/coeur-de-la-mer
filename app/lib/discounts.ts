import { supabase } from './supabase';

export interface UserDiscount {
  id?: string;
  discount_percentage: number;
  discount_type: string;
  expires_at: string | null;
}

/**
 * Otorga el descuento de bienvenida (10%) a un usuario cuando se registra
 */
export async function grantLoginDiscount(userId: string): Promise<{ error: any; data?: any }> {
  try {
    console.log('Intentando otorgar descuento para usuario:', userId);
    
    const { data, error } = await supabase.rpc('grant_login_discount', {
      user_uuid: userId
    });

    if (error) {
      console.error('Error granting login discount:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      return { error };
    }

    console.log('Descuento otorgado exitosamente:', data);
    return { error: null, data };
  } catch (error: any) {
    console.error('Error in grantLoginDiscount:', error);
    return { error };
  }
}

/**
 * Obtiene el descuento activo de un usuario (solo si no ha sido usado)
 */
export async function getUserActiveDiscount(userId: string): Promise<UserDiscount | null> {
  try {
    const { data, error } = await supabase.rpc('get_user_active_discount', {
      user_uuid: userId
    });

    if (error) {
      console.error('Error getting user discount:', error);
      return null;
    }

    if (data && data.length > 0) {
      return data[0] as UserDiscount;
    }

    return null;
  } catch (error) {
    console.error('Error in getUserActiveDiscount:', error);
    return null;
  }
}

/**
 * Marca un descuento como usado
 */
export async function markDiscountAsUsed(discountId: string, userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase.rpc('mark_discount_as_used', {
      discount_uuid: discountId,
      user_uuid: userId
    });

    if (error) {
      console.error('Error marking discount as used:', error);
      return false;
    }

    return data === true;
  } catch (error) {
    console.error('Error in markDiscountAsUsed:', error);
    return false;
  }
}

/**
 * Otorga el descuento de reseña (5%) a un usuario cuando reseña un producto
 */
export async function grantReviewDiscount(userId: string): Promise<{ error: any; data?: any }> {
  try {
    console.log('Intentando otorgar descuento de reseña para usuario:', userId);
    
    const { data, error } = await supabase.rpc('grant_review_discount', {
      user_uuid: userId
    });

    if (error) {
      console.error('Error granting review discount:', error);
      return { error };
    }

    console.log('Descuento de reseña otorgado exitosamente:', data);
    return { error: null, data };
  } catch (error: any) {
    console.error('Error in grantReviewDiscount:', error);
    return { error };
  }
}

/**
 * Otorga el descuento de volumen (10%) cuando el usuario alcanza múltiplos de 500k
 */
export async function grantVolumeDiscount(userId: string): Promise<{ error: any; data?: any }> {
  try {
    console.log('Intentando otorgar descuento de volumen para usuario:', userId);
    
    const { data, error } = await supabase.rpc('grant_volume_discount', {
      user_uuid: userId
    });

    if (error) {
      console.error('Error granting volume discount:', error);
      return { error };
    }

    if (data) {
      console.log('Descuento de volumen otorgado exitosamente:', data);
      return { error: null, data };
    }

    // No hay error pero tampoco se otorgó descuento (aún no alcanzó el múltiplo)
    return { error: null, data: null };
  } catch (error: any) {
    console.error('Error in grantVolumeDiscount:', error);
    return { error };
  }
}

/**
 * Calcula el precio con descuento aplicado
 */
export function applyDiscount(price: number, discountPercentage: number): number {
  const discount = price * (discountPercentage / 100);
  return price - discount;
}

