import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-8 md:py-12 px-4">
      <div className="relative">
        {/* Círculo exterior */}
        <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-gray-200 border-t-[#009EE0] rounded-full animate-spin"></div>
        
        {/* Círculo interior */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-8 md:h-8 border-4 border-gray-100 border-t-[#009EE0] rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
      </div>
      
      <div className="mt-4 md:mt-6 text-center">
        <Loader2 className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 md:mb-3 text-[#009EE0] animate-spin" />
        <h3 className="text-base md:text-lg font-medium text-gray-900 mb-1 md:mb-2">
          Cargando preguntas frecuentes
        </h3>
        <p className="text-sm md:text-base text-gray-600">
          Por favor, espera un momento...
        </p>
      </div>
    </div>
  );
} 