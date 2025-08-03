import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b-2 border-gray-200 shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
        <div className="flex items-center justify-between">
          {/* Logo e información institucional */}
          <div className="flex items-center space-x-3 md:space-x-6">
            {/* Logo de la residencia */}
            <img
              src="/logoResidencia.png"
              alt="Logo Residencia Florentino Cuevillas"
              className="w-12 h-12 md:w-16 md:h-16 object-contain flex-shrink-0"
            />
            
            {/* Información institucional */}
            <div className="min-w-0 flex-1">
              <h1 className="text-lg md:text-2xl font-bold text-[#009EE0] leading-tight">
                Residencia Florentino Cuevillas
              </h1>
              <p className="text-xs md:text-base text-gray-600">
                Xunta de Galicia • Ourense
              </p>
            </div>
          </div>

          {/* Logo de la Xunta en desktop, teléfono en móvil */}
          <div className="hidden lg:flex items-center">
            <img
              src="/logoXunta.png"
              alt="Logo de la Xunta de Galicia"
              className="h-8 md:h-12 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </header>
  );
} 