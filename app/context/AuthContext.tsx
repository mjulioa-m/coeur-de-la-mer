'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User, AuthChangeEvent } from '@supabase/supabase-js';
import { grantLoginDiscount } from '../lib/discounts';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, name?: string, phone?: string) => Promise<{ error: any; data?: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Obtener sesión actual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Escuchar cambios de autenticación
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      
      // Otorgar descuento cuando el usuario se registra o confirma su email
      const eventType = event as string;
      if (session?.user && (eventType === 'SIGNED_UP' || eventType === 'TOKEN_REFRESHED')) {
        try {
          // Verificar si el usuario ya tiene un descuento antes de otorgar uno nuevo
          const existingDiscount = await supabase
            .from('user_discounts')
            .select('id')
            .eq('user_id', session.user.id)
            .eq('discount_type', 'login_bonus')
            .eq('is_active', true)
            .single();

          // Solo otorgar si no existe un descuento activo
          if (!existingDiscount.data) {
            const result = await grantLoginDiscount(session.user.id);
            if (result.error) {
              console.error('Error granting login discount:', result.error);
            } else {
              console.log('Descuento otorgado exitosamente');
            }
          }
        } catch (error) {
          console.error('Error en onAuthStateChange al otorgar descuento:', error);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (email: string, password: string, name?: string, phone?: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name || email.split('@')[0],
            phone: phone || '',
          },
          // Solo configurar emailRedirectTo si el email está en la lista de autorizados
          // Para desarrollo, podemos omitirlo o configurar un SMTP personalizado
          emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : undefined,
        },
      });
      
      // Si hay un error relacionado con el email, informar al usuario
      if (error) {
        // Si el error es por SMTP no configurado o email no autorizado, ofrecer una solución
        if (error.message?.includes('Error sending confirmation email') || 
            error.message?.includes('unexpected_failure')) {
          return { 
            error: { 
              message: 'El sistema de emails no está configurado. Por favor, contacta al administrador o verifica que tu email esté autorizado para desarrollo.',
              code: 'email_not_configured'
            } 
          };
        }
        return { error };
      }
      
      // Si el registro fue exitoso, actualizar el perfil con el nombre y teléfono
      if (data?.user) {
        try {
          await supabase
            .from('user_profiles')
            .upsert({
              id: data.user.id,
              name: name || email.split('@')[0],
              phone: phone || '',
            });
        } catch (profileError) {
          // Si falla actualizar el perfil, registrar el error pero no fallar el registro
          console.error('Error actualizando perfil:', profileError);
        }

        // Otorgar descuento inmediatamente al registrarse
        try {
          const discountResult = await grantLoginDiscount(data.user.id);
          if (discountResult.error) {
            console.error('Error otorgando descuento:', discountResult.error);
          } else {
            console.log('Descuento otorgado exitosamente:', discountResult.data);
          }
        } catch (discountError) {
          console.error('Error en grantLoginDiscount:', discountError);
        }
      }
      
      // Si el registro fue exitoso pero requiere confirmación de email
      // Supabase puede retornar null en data.user si requiere confirmación
      // En ese caso, no es un error, solo necesita confirmar el email
      return { error: null, data };
    } catch (err: any) {
      return { error: err };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

