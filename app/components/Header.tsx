'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import AuthModal from './AuthModal';
import { Poppins, Allura, Montserrat } from 'next/font/google';

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

const allura = Allura({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-allura',
});

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export default function Header() {
  const { getTotalItems } = useCart();
  const { user, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const totalItems = getTotalItems();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Coeur de la Mer Logo"
                width={90}
                height={90}
                className="object-contain"
              />
            </div>
            <span className={`${montserrat.className} text-2xl font-bold text-black`}>
              COEUR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-black transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/productos" className="text-gray-700 hover:text-black transition-colors font-medium">
              Productos
            </Link>
            <Link href="/sobre-nosotros" className="text-gray-700 hover:text-black transition-colors font-medium">
              Sobre Nosotros
            </Link>
            <Link href="/contacto" className="text-gray-700 hover:text-black transition-colors font-medium">
              Contacto
            </Link>
          </nav>

          {/* User & Cart Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link href="/perfil" className="p-2 rounded-full hover:bg-stone-100 transition-colors">
                  <User className="w-6 h-6 text-gray-700 hover:text-black transition-colors" />
                </Link>
                <button
                  onClick={signOut}
                  className="p-2 rounded-full hover:bg-stone-100 transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-6 h-6 text-gray-700 hover:text-black transition-colors" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-4 py-2 text-gray-700 hover:text-black transition-colors font-medium"
              >
                Iniciar Sesión
              </button>
            )}
            <Link href="/carrito" className="relative group">
              <div className="relative p-2 rounded-full hover:bg-stone-100 transition-colors">
                <ShoppingBag className="w-6 h-6 text-gray-700 group-hover:text-black transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-stone-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 text-gray-700 hover:text-black transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="/productos"
              className="block py-2 text-gray-700 hover:text-black transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Productos
            </Link>
            <Link
              href="/sobre-nosotros"
              className="block py-2 text-gray-700 hover:text-black transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre Nosotros
            </Link>
            <Link
              href="/contacto"
              className="block py-2 text-gray-700 hover:text-black transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
          </nav>
        )}
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </header>
  );
}

