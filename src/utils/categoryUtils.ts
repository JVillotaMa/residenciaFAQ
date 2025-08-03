import { FAQ } from '../types/faq';

/**
 * Extrae las categorías únicas de las FAQs existentes
 * Solo incluye categorías que tienen al menos una pregunta
 */
export function getUniqueCategories(faqs: FAQ[]): string[] {
  // Extraer categorías únicas y filtrar las vacías
  const categories = Array.from(
    new Set(
      faqs
        .map(faq => faq.categoria)
        .filter((category): category is string => 
          category !== undefined && category.trim().length > 0
        )
    )
  );

  // Ordenar alfabéticamente
  return categories.sort();
}

/**
 * Filtra FAQs por categoría
 */
export function filterFAQsByCategory(faqs: FAQ[], category: string): FAQ[] {
  if (!category) return faqs;
  
  return faqs.filter(faq => 
    faq.categoria && faq.categoria.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Busca FAQs por término de búsqueda (pregunta y respuesta)
 */
export function searchFAQs(faqs: FAQ[], searchTerm: string): FAQ[] {
  if (!searchTerm.trim()) return faqs;
  
  const term = searchTerm.toLowerCase();
  
  return faqs.filter(faq =>
    faq.pregunta.toLowerCase().includes(term) ||
    faq.respuesta.toLowerCase().includes(term)
  );
}

/**
 * Filtra y busca FAQs combinando categoría y término de búsqueda
 */
export function filterAndSearchFAQs(
  faqs: FAQ[], 
  category: string, 
  searchTerm: string
): FAQ[] {
  let filtered = faqs;
  
  // Filtrar por categoría
  if (category) {
    filtered = filterFAQsByCategory(filtered, category);
  }
  
  // Buscar por término
  if (searchTerm) {
    filtered = searchFAQs(filtered, searchTerm);
  }
  
  return filtered;
}

/**
 * Obtiene estadísticas de categorías
 */
export function getCategoryStats(faqs: FAQ[]): { category: string; count: number }[] {
  const categoryCounts = new Map<string, number>();
  
  faqs.forEach(faq => {
    if (faq.categoria) {
      const category = faq.categoria;
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }
  });
  
  return Array.from(categoryCounts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => a.category.localeCompare(b.category));
} 