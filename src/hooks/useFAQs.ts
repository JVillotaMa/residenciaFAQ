import { useState, useEffect } from 'react';
import { FAQ } from '../types/faq';
import { FAQService } from '../services/faqService';

interface UseFAQsReturn {
  faqs: FAQ[];
  loading: boolean;
  error: string | null;
  errorDetails?: string;
}

export function useFAQs(): UseFAQsReturn {
  // Estados para manejar los datos, carga y errores
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | undefined>(undefined);

  // Función para cargar las FAQs desde la API
  const fetchFAQs = async () => {
    try {
      setLoading(true);
      setError(null);
      setErrorDetails(undefined);
      
      // Llamar al servicio para obtener las FAQs
      const data = await FAQService.getFAQs();
      setFaqs(data);
      
    } catch (err) {
      console.error('Error en useFAQs:', err);
      
      // Manejar errores específicos de Google Sheets
      if (err instanceof Error) {
        setError(err.message);
        
        // Extraer detalles del error si están disponibles
        if (err.message.includes('Google Sheets')) {
          setErrorDetails('Verifica la configuración de Google Sheets');
        } else if (err.message.includes('404')) {
          setErrorDetails('Google Sheets no encontrado');
        } else if (err.message.includes('403')) {
          setErrorDetails('Acceso denegado al Google Sheets');
        } else if (err.message.includes('API key')) {
          setErrorDetails('Error de autenticación con Google API');
        }
      } else {
        setError('Error desconocido al cargar las FAQs');
      }
    } finally {
      setLoading(false);
    }
  };

  // Efecto que se ejecuta al montar el componente
  useEffect(() => {
    fetchFAQs();
  }, []);

  return { faqs, loading, error, errorDetails };
} 