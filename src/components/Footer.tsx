import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-12 md:mt-16">
      <div className="container mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Información de contacto */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-[#009EE0] mb-3 md:mb-4">
              Contacto
            </h3>
            <div className="space-y-2 md:space-y-3 text-sm text-gray-600">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Phone className="w-4 h-4 text-[#009EE0] flex-shrink-0" />
                <span>+34 988 XXX XXX</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Mail className="w-4 h-4 text-[#009EE0] flex-shrink-0" />
                <span className="break-all">info@residenciaflorentino.es</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <MapPin className="w-4 h-4 text-[#009EE0] flex-shrink-0" />
                <span>Ourense, Galicia</span>
              </div>
            </div>
          </div>

          {/* Horarios */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-[#009EE0] mb-3 md:mb-4">
              Horarios
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div>
                <span className="font-medium">Lunes a Viernes:</span>
                <br />
                <span>8:00 - 20:00</span>
              </div>
              <div>
                <span className="font-medium">Fines de semana:</span>
                <br />
                <span>9:00 - 18:00</span>
              </div>
            </div>
          </div>

          {/* Enlaces útiles */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-[#009EE0] mb-3 md:mb-4">
              Enlaces útiles
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="#"
                className="block text-gray-600 hover:text-[#009EE0] transition-colors"
              >
                Normas de convivencia
              </a>
              <a
                href="#"
                className="block text-gray-600 hover:text-[#009EE0] transition-colors"
              >
                Solicitud de plaza
              </a>
              <a
                href="#"
                className="block text-gray-600 hover:text-[#009EE0] transition-colors"
              >
                Instalaciones
              </a>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-200 mt-6 md:mt-8 pt-4 md:pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 space-y-2 md:space-y-0">
            <div className="flex items-center space-x-2">
              <img
                src="/logoXunta.png"
                alt="Logo de la Xunta de Galicia"
                className="h-8 md:h-12 w-auto object-contain"
              />
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs md:text-sm">
                © 2024 Residencia Florentino Cuevillas. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 