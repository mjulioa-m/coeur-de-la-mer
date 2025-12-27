'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../context/AuthContext';
import { X, Mail, Lock, User as UserIcon, Phone } from 'lucide-react';
import { showToast } from './Toast';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { signIn, signUp } = useAuth();

  // Asegurar que el componente esté montado en el cliente
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen && mounted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, mounted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        if (!email.trim()) {
          setError('Por favor, ingresa tu correo electrónico');
          setLoading(false);
          return;
        }
        if (!password.trim()) {
          setError('Por favor, ingresa tu contraseña');
          setLoading(false);
          return;
        }

        const { error } = await signIn(email, password);
        if (error) {
          setError(error.message || 'Error al iniciar sesión. Verifica tus credenciales.');
        } else {
          onClose();
          resetForm();
        }
      } else {
        // Validar campos en modo registro
        if (!name || !name.trim()) {
          setError('⚠️ Por favor, ingresa tu nombre completo');
          setLoading(false);
          return;
        }

        if (!email.trim()) {
          setError('Por favor, ingresa tu correo electrónico');
          setLoading(false);
          return;
        }

        if (!password.trim()) {
          setError('Por favor, ingresa tu contraseña');
          setLoading(false);
          return;
        }

        // Validar que la contraseña tenga al menos 6 caracteres
        if (password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres');
          setLoading(false);
          return;
        }

        const result = await signUp(email, password, name, phone);

        if (result.error) {
          // Manejar diferentes tipos de errores
          let errorMessage = 'Error al crear la cuenta. Por favor, intenta de nuevo.';
          
          const errorMsg = result.error.message || result.error.toString();
          const errorCode = result.error.code;
          
          if (errorCode === 'email_not_configured') {
            errorMessage = '⚠️ El sistema de emails no está configurado. Para desarrollo, puedes:\n\n1. Agregar tu email a la lista de miembros del equipo en Supabase, o\n2. Configurar un servidor SMTP personalizado, o\n3. Contactar al administrador para habilitar tu email.';
          } else if (errorMsg.includes('already registered') || errorMsg.includes('already been registered')) {
            errorMessage = 'Este correo electrónico ya está registrado. Intenta iniciar sesión.';
          } else if (errorMsg.includes('Invalid email') || errorMsg.includes('email')) {
            errorMessage = 'Por favor, ingresa un correo electrónico válido.';
          } else if (errorMsg.includes('Password') || errorMsg.includes('password')) {
            errorMessage = 'La contraseña no cumple con los requisitos.';
          } else if (errorMsg.includes('Error sending confirmation email') || errorMsg.includes('unexpected_failure')) {
            errorMessage = '⚠️ No se pudo enviar el email de confirmación. Esto puede deberse a que:\n\n1. Tu email no está autorizado para desarrollo\n2. El servidor SMTP no está configurado\n3. El límite de emails por hora se ha alcanzado\n\nPor favor, contacta al administrador.';
          } else {
            errorMessage = errorMsg || errorMessage;
          }
          
          setError(errorMessage);
        } else {
          // Registro exitoso
          setError('');
          
          // Verificar si el usuario fue creado inmediatamente o requiere confirmación
          if (result.data?.user && result.data?.session) {
            // Si el usuario fue creado inmediatamente (sin confirmación de email)
            showToast('¡Cuenta creada exitosamente! Bienvenido.', 'success');
            onClose();
            resetForm();
          } else if (result.data?.user) {
            // Usuario creado pero requiere confirmación de email
            showToast('¡Registro exitoso! Por favor, verifica tu correo electrónico para activar tu cuenta.', 'info');
            setMode('login');
            resetForm();
          } else {
            // Caso inesperado - mostrar mensaje de éxito de todos modos
            showToast('¡Registro completado! Por favor, verifica tu correo electrónico para activar tu cuenta.', 'info');
            setMode('login');
            resetForm();
          }
        }
      }
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setPhone('');
    setError('');
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError('');
  };

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-black p-6">
          <button
            onClick={onClose}
            type="button"
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors z-10"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="pr-10">
            <h2 className="text-3xl font-bold text-white">
              {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
            </h2>
            <p className="text-white/90 mt-2 text-sm">
              {mode === 'login'
                ? 'Bienvenido de nuevo'
                : 'Únete a nuestra comunidad'}
            </p>
          </div>
        </div>

        <form 
          onSubmit={handleSubmit}
          className="p-6 space-y-4"
          noValidate
        >
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label htmlFor="name-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    id="name-input"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="Tu nombre completo"
                    required
                    autoComplete="name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  Celular
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="+57 300 123 4567"
                    autoComplete="tel"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label htmlFor="email-input" className="block text-sm font-semibold text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="tu@email.com"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password-input" className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña {mode === 'register' && <span className="text-gray-500 font-normal">(mínimo 6 caracteres)</span>}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                id="password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="••••••••"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-black text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? 'Procesando...'
              : mode === 'login'
              ? 'Iniciar Sesión'
              : 'Crear Cuenta'}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={switchMode}
              className="text-sm text-black hover:text-gray-800 font-medium"
            >
              {mode === 'login'
                ? '¿No tienes cuenta? Regístrate'
                : '¿Ya tienes cuenta? Inicia sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // Renderizar el modal usando portal en el body para que flote sobre todo
  return createPortal(modalContent, document.body);
}

