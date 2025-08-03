import { FAQ, FAQResponse } from '@/types/faq';

export class FAQService {
  /**
   * Función auxiliar para manejar respuestas HTTP
   * Verifica si la respuesta es exitosa y parsea el JSON
   */
  private static async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  /**
   * Obtiene todas las FAQs del servidor
   * Retorna un array de objetos FAQ
   */
  static async getFAQs(): Promise<FAQ[]> {
    try {
      // Hacer petición GET a la API local
      const response = await fetch('/api/faqs', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Procesar la respuesta y extraer los datos
      const data: FAQResponse = await this.handleResponse<FAQResponse>(response);
      return data.faqs;
    } catch (error) {
      console.error('Error fetching FAQs:', error);
      throw new Error('No se pudieron cargar las preguntas frecuentes');
    }
  }

  /**
   * Obtiene FAQs filtradas por categoría
   * @param category - Nombre de la categoría a filtrar
   */
  static async getFAQsByCategory(category: string): Promise<FAQ[]> {
    try {
      // Hacer petición GET con parámetro de categoría
      const response = await fetch(`/api/faqs?category=${encodeURIComponent(category)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Procesar la respuesta
      const data: FAQResponse = await this.handleResponse<FAQResponse>(response);
      return data.faqs;
    } catch (error) {
      console.error('Error fetching FAQs by category:', error);
      throw new Error('No se pudieron cargar las preguntas frecuentes por categoría');
    }
  }

  /**
   * Busca FAQs por texto en preguntas y respuestas
   * @param query - Término de búsqueda
   */
  static async searchFAQs(query: string): Promise<FAQ[]> {
    try {
      // Hacer petición GET con parámetro de búsqueda
      const response = await fetch(`/api/faqs?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Procesar la respuesta
      const data: FAQResponse = await this.handleResponse<FAQResponse>(response);
      return data.faqs;
    } catch (error) {
      console.error('Error searching FAQs:', error);
      throw new Error('No se pudo realizar la búsqueda');
    }
  }
} 