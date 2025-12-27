import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="relative flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="Coeur de la Mer Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-black">
                COEUR
              </span>
            </Link>
            <p className="text-gray-600 mb-4 max-w-md">
              Tu destino para maquillaje de calidad premium. Descubre productos que realzan tu belleza natural.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/Coeurdelamer_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-black group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/productos" className="text-gray-600 hover:text-black transition-colors">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros" className="text-gray-600 hover:text-black transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-600 hover:text-black transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contacto</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <a href="tel:+1234567890" className="hover:text-black transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-200 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Coeur de la Mer. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

