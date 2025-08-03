'use client';

import { useState, useEffect } from 'react';
import { HelpCircle, Search, AlertCircle } from 'lucide-react';
import FAQItem from './FAQItem';
import { FAQ } from '../types/faq';

interface FAQListProps {
  faqs: FAQ[];
}

export default function FAQList({ faqs }: FAQListProps) {
  // Estados para manejar filtros y búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [filteredFAQs, setFilteredFAQs] = useState<FAQ[]>(faqs);
  const [categories, setCategories] = useState<string[]>([]);

  // Extraer categorías únicas de las FAQs existentes
  useEffect(() => {
    const uniqueCategories = Array.from(
      new Set(
        faqs
          .map(faq => faq.categoria)
          .filter((category): category is string => 
            category !== undefined && category.trim().length > 0
          )
      )
    ).sort();
    
    setCategories(uniqueCategories);
  }, [faqs]);

  // Filtrar FAQs basado en búsqueda y categoría
  useEffect(() => {
    let filtered = faqs;

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = filtered.filter(faq =>
        faq.pregunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.respuesta.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter(faq => faq.categoria === selectedCategory);
    }

    setFilteredFAQs(filtered);
  }, [faqs, searchTerm, selectedCategory]);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-0">
      {/* Cabecera con título y búsqueda */}
      <div className="my-8 md:my-10">
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-6 md:mb-8">
          <div className="bg-[#009EE0] p-3 md:p-4 rounded-full shadow-lg">
            <HelpCircle className="w-8 h-8 md:w-12 md:h-12 text-white" />
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-[#009EE0] text-center md:text-left">
            Preguntas Frecuentes
          </h1>
        </div>

        {/* Barra de búsqueda */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar preguntas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 md:py-4 border border-gray-300 focus:border-[#009EE0] focus:outline-none text-gray-700 text-base"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Filtros por categoría - solo mostrar si hay categorías */}
        {categories.length > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-3 md:px-4 py-2 text-sm font-medium border ${
                  selectedCategory === ''
                    ? 'bg-[#009EE0] text-white border-[#009EE0]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#009EE0]'
                }`}
              >
                Todas
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 md:px-4 py-2 text-sm font-medium border ${
                    selectedCategory === category
                      ? 'bg-[#009EE0] text-white border-[#009EE0]'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-[#009EE0]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Contador de resultados */}
        {filteredFAQs.length > 0 && (
          <div className="mb-4 text-center md:text-left">
            <p className="text-sm text-gray-600">
              Mostrando {filteredFAQs.length} de {faqs.length} preguntas
              {selectedCategory && ` en "${selectedCategory}"`}
            </p>
          </div>
        )}
      </div>

      {/* Lista de FAQs */}
      <div className="space-y-3 md:space-y-4">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq) => (
            <FAQItem key={faq.id} faq={faq} />
          ))
        ) : (
          <div className="text-center py-8 md:py-12">
            <div className="bg-gray-50 p-4 md:p-6 border border-gray-200 rounded-lg">
              <AlertCircle className="w-8 h-8 md:w-12 md:h-12 text-gray-400 mx-auto mb-3 md:mb-4" />
              <h3 className="text-base md:text-lg font-medium text-gray-900 mb-2">
                No se encontraron resultados
              </h3>
              <p className="text-sm md:text-base text-gray-600">
                {searchTerm 
                  ? `No hay preguntas que coincidan con "${searchTerm}"`
                  : selectedCategory 
                    ? `No hay preguntas en la categoría "${selectedCategory}"`
                    : 'Intenta con otros términos de búsqueda o categorías'
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 