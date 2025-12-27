import { useState, useEffect, useRef } from 'react';
import { getUserActiveDiscount } from '../lib/discounts';

export function useVolumeDiscount(userId: string | undefined) {
  const [showModal, setShowModal] = useState(false);
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    const checkVolumeDiscount = async () => {
      if (!userId || hasCheckedRef.current) return;

      try {
        const discount = await getUserActiveDiscount(userId);
        if (discount && discount.discount_type === 'volume_bonus') {
          // Mostrar el modal siempre que tenga el descuento (sin localStorage)
          setTimeout(() => {
            setShowModal(true);
          }, 1500);
        }
        hasCheckedRef.current = true;
      } catch (error) {
        console.error('Error checking volume discount:', error);
      }
    };

    checkVolumeDiscount();
  }, [userId]);

  // Resetear el check cuando el userId cambia (nuevo login o recarga)
  useEffect(() => {
    hasCheckedRef.current = false;
  }, [userId]);

  // Escuchar eventos personalizados para cuando se otorga un nuevo descuento
  useEffect(() => {
    const handleVolumeDiscountGranted = async () => {
      if (userId) {
        // Esperar un poco para que el backend actualice
        setTimeout(async () => {
          try {
            const discount = await getUserActiveDiscount(userId);
            if (discount && discount.discount_type === 'volume_bonus') {
              setShowModal(true);
            }
          } catch (error) {
            console.error('Error checking volume discount after grant:', error);
          }
        }, 1000);
      }
    };

    window.addEventListener('volumeDiscountGranted', handleVolumeDiscountGranted);
    return () => window.removeEventListener('volumeDiscountGranted', handleVolumeDiscountGranted);
  }, [userId]);

  return { showModal, setShowModal };
}

