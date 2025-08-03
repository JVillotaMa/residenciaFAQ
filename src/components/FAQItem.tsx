'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ } from '../types/faq';

interface FAQItemProps {
  faq: FAQ;
}

export default function FAQItem({ faq }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 hover:border-[#009EE0] transition-colors rounded-lg">
      {/* Pregunta */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 md:px-6 py-3 md:py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50 rounded-lg"
      >
        <h3 className="text-base md:text-lg font-medium text-gray-900 pr-3 md:pr-4 leading-relaxed">
          {faq.pregunta}
        </h3>
        
        {/* Icono de flecha */}
        <div className={`flex-shrink-0 transition-transform duration-200 ${
          isOpen ? 'rotate-180' : ''
        }`}>
          <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-[#009EE0]" />
        </div>
      </button>

      {/* Respuesta */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-gray-50 rounded-b-lg">
          <div className="px-4 md:px-6 py-3 md:py-4">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              {faq.respuesta}
            </p>
          </div>
        </div>
      )}
    </div>
  );
} 