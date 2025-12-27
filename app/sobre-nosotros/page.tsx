import Image from 'next/image';
import { Heart, Sparkles, Award, Users } from 'lucide-react';

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-stone-200 via-stone-100 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-black mb-6">
            Sobre Coeur de la Mer
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Tu belleza es nuestra pasión. Creemos que cada persona merece sentirse radiante y confiada.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Coeur de la Mer nació de un sueño: hacer que el maquillaje de calidad premium
                  sea accesible para todos. Fundada en 2020, nuestra marca se ha convertido en
                  sinónimo de excelencia, innovación y belleza auténtica.
                </p>
                <p>
                  Cada producto que creamos está cuidadosamente formulado con ingredientes de la
                  más alta calidad, probado por expertos en belleza y diseñado para realzar tu
                  belleza natural. Creemos que el maquillaje no se trata de ocultar quién eres,
                  sino de celebrar tu individualidad.
                </p>
                <p>
                  Nuestro compromiso va más allá de crear productos excepcionales. Trabajamos
                  constantemente para ser una marca sostenible, inclusiva y que empodere a cada
                  persona a sentirse segura y hermosa.
                </p>
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
                alt="Equipo trabajando en maquillaje y belleza"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Los principios que guían todo lo que hacemos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Calidad Premium</h3>
              <p className="text-gray-600">
                Utilizamos solo los mejores ingredientes y procesos de fabricación para garantizar
                productos excepcionales que superan las expectativas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Inclusividad</h3>
              <p className="text-gray-600">
                Creemos que la belleza viene en todas las formas, tamaños y colores. Nuestros
                productos están diseñados para todos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovación</h3>
              <p className="text-gray-600">
                Estamos constantemente investigando y desarrollando nuevas fórmulas y técnicas
                para ofrecerte lo último en belleza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-black mb-2">
                50K+
              </div>
              <div className="text-gray-600">Clientes Felices</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">
                200+
              </div>
              <div className="text-gray-600">Productos</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">
                4.8
              </div>
              <div className="text-gray-600">Valoración Media</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-black mb-2">
                30+
              </div>
              <div className="text-gray-600">Países</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

