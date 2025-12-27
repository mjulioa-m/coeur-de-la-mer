'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types/product';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => Promise<void>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useAuth();
  const isClearingRef = React.useRef(false);

  // Cargar carrito al iniciar
  useEffect(() => {
    async function loadCart() {
      if (user) {
        try {
          // Cargar desde Supabase si el usuario está autenticado
          const { data, error } = await supabase
            .from('saved_carts')
            .select('cart_items')
            .eq('user_id', user.id)
            .maybeSingle(); // Usar maybeSingle en lugar de single para evitar error si no existe

          if (!error && data?.cart_items && Array.isArray(data.cart_items) && data.cart_items.length > 0) {
            setCart(data.cart_items as CartItem[]);
          } else {
            // Si no hay carrito en Supabase, intentar cargar desde localStorage
            const savedCart = localStorage.getItem('coeur-de-la-mer-cart');
            if (savedCart) {
              try {
                const parsedCart = JSON.parse(savedCart);
                if (Array.isArray(parsedCart)) {
                  setCart(parsedCart);
                  // Migrar carrito de localStorage a Supabase
                  const cartItemsToSave = parsedCart.map((item: CartItem) => ({
                    id: item.id,
                    name: item.name,
                    price: Number(item.price),
                    image: item.image,
                    quantity: item.quantity,
                  }));
                  await supabase
                    .from('saved_carts')
                    .upsert({
                      user_id: user.id,
                      cart_items: cartItemsToSave,
                    }, {
                      onConflict: 'user_id',
                    });
                }
              } catch (parseError) {
                console.error('Error parsing localStorage cart:', parseError);
              }
            }
          }
        } catch (error) {
          console.error('Error loading cart:', error);
          // Fallback a localStorage si falla Supabase
          const savedCart = localStorage.getItem('coeur-de-la-mer-cart');
          if (savedCart) {
            try {
              const parsedCart = JSON.parse(savedCart);
              if (Array.isArray(parsedCart)) {
                setCart(parsedCart);
              }
            } catch (parseError) {
              console.error('Error parsing localStorage cart:', parseError);
            }
          }
        }
      } else {
        // Cargar desde localStorage si no está autenticado
        try {
          const savedCart = localStorage.getItem('coeur-de-la-mer-cart');
          if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            if (Array.isArray(parsedCart)) {
              setCart(parsedCart);
            }
          }
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
        }
      }
    }
    loadCart();
  }, [user]);

  // Guardar carrito cuando cambia (con debounce para evitar guardados frecuentes)
  useEffect(() => {
    // No guardar si estamos limpiando el carrito
    if (isClearingRef.current) {
      return;
    }

    // Evitar guardar al inicializar si el carrito está vacío
    if (!user || cart === undefined) {
      if (!user && cart && cart.length > 0) {
        // Guardar en localStorage si no está autenticado y hay items
        try {
          localStorage.setItem('coeur-de-la-mer-cart', JSON.stringify(cart));
        } catch (error) {
          console.error('Error saving to localStorage:', error);
        }
      }
      return;
    }

    // No guardar si el carrito está vacío (para evitar guardar un carrito vacío después de limpiar)
    if (cart.length === 0) {
      return;
    }

    // Debounce: esperar 500ms antes de guardar para evitar guardados excesivos
    const timeoutId = setTimeout(async () => {
      // Verificar de nuevo si estamos limpiando antes de guardar
      if (isClearingRef.current) {
        return;
      }

      try {
        // Limpiar y preparar los items del carrito para guardar (solo propiedades necesarias)
        const cartItemsToSave = cart.map((item) => ({
          id: String(item.id),
          name: String(item.name),
          price: typeof item.price === 'number' ? item.price : Number(item.price),
          image: String(item.image || ''),
          quantity: Number(item.quantity),
        }));

        // Validar que todos los items tengan los campos requeridos
        const validItems = cartItemsToSave.filter(
          (item) => item.id && item.name && !isNaN(item.price) && item.quantity > 0
        );

        // No guardar si no hay items válidos
        if (validItems.length === 0) {
          return;
        }

        // Guardar en Supabase si el usuario está autenticado
        const { data, error } = await supabase
          .from('saved_carts')
          .upsert(
            {
              user_id: user.id,
              cart_items: validItems,
            },
            {
              onConflict: 'user_id',
            }
          );

        if (error) {
          console.error('Error saving cart to Supabase:', {
            message: error.message,
            details: error.details,
            hint: error.hint,
            code: error.code,
          });
          // Intentar guardar en localStorage como respaldo si falla Supabase
          try {
            localStorage.setItem('coeur-de-la-mer-cart', JSON.stringify(cart));
          } catch (localError) {
            console.error('Error saving to localStorage:', localError);
          }
        }
      } catch (err) {
        console.error('Unexpected error saving cart:', err);
        // Fallback a localStorage solo si hay items
        if (cart.length > 0) {
          try {
            localStorage.setItem('coeur-de-la-mer-cart', JSON.stringify(cart));
          } catch (localError) {
            console.error('Error saving to localStorage:', localError);
          }
        }
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [cart, user]);

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = async () => {
    // Marcar que estamos limpiando para evitar que el useEffect guarde de nuevo
    isClearingRef.current = true;
    
    // Limpiar el estado local primero
    setCart([]);
    
    // También limpiar el carrito guardado en Supabase y localStorage
    if (user) {
      try {
        // Eliminar el carrito guardado en Supabase
        await supabase
          .from('saved_carts')
          .delete()
          .eq('user_id', user.id);
      } catch (error) {
        console.error('Error clearing cart from Supabase:', error);
      }
    }
    
    // Limpiar también localStorage
    try {
      localStorage.removeItem('coeur-de-la-mer-cart');
    } catch (error) {
      console.error('Error clearing cart from localStorage:', error);
    }
    
    // Resetear la bandera después de un pequeño delay para asegurar que el useEffect no guarde
    setTimeout(() => {
      isClearingRef.current = false;
    }, 600);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

