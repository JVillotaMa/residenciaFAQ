import { NextRequest, NextResponse } from 'next/server';
import { getFAQsFromGoogleSheets } from '../../../services/googleSheetsService';
import { getUniqueCategories, filterAndSearchFAQs } from '../../../utils/categoryUtils';
import { GOOGLE_SHEETS_CONFIG } from '../../../config/googleSheets';
import { validateEnvironmentVariables } from '../../../utils/envValidation';

/**
 * GET /api/faqs
 * Obtiene todas las FAQs desde Google Sheets con filtros opcionales
 */
export async function GET(request: NextRequest) {
  try {
    // Validar variables de entorno primero
    const envValidation = validateEnvironmentVariables();
    if (!envValidation.isValid) {
      return NextResponse.json(
        { 
          error: 'Error de configuración',
          details: 'Variables de entorno faltantes o mal configuradas',
          configErrors: envValidation.errors,
          timestamp: new Date().toISOString()
        },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || '';
    const searchTerm = searchParams.get('q') || '';

    // Obtener FAQs desde Google Sheets (rango opcional)
    const faqs = await getFAQsFromGoogleSheets(
      GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      GOOGLE_SHEETS_CONFIG.RANGE // Puede ser undefined para usar primera hoja
    );

    // Si no hay FAQs, devolver error
    if (faqs.length === 0) {
      return NextResponse.json(
        { 
          error: 'No se encontraron FAQs en Google Sheets',
          details: 'El spreadsheet está vacío o no tiene datos válidos. Añade al menos una pregunta en las filas 2, 3, 4, etc.'
        },
        { status: 404 }
      );
    }

    // Filtrar FAQs usando las utilidades
    const filteredFAQs = filterAndSearchFAQs(faqs, category, searchTerm);

    // Obtener categorías dinámicas (solo las que tienen preguntas)
    const categories = getUniqueCategories(faqs);

    return NextResponse.json({
      faqs: filteredFAQs,
      total: filteredFAQs.length,
      categories: categories,
      totalCategories: categories.length,
      source: 'Google Sheets',
      autoRange: !GOOGLE_SHEETS_CONFIG.RANGE // Indica si se usó rango automático
    });

  } catch (error) {
    console.error('Error en API /api/faqs:', error);
    
    // Determinar el tipo de error y devolver mensaje específico
    let errorMessage = 'Error al cargar las FAQs desde Google Sheets';
    let errorDetails = 'Error desconocido';
    let statusCode = 500;

    if (error instanceof Error) {
      errorDetails = error.message;
      
      // Errores específicos de configuración
      if (error.message.includes('Error de configuración')) {
        errorMessage = 'Error de configuración de Google Sheets';
        errorDetails = 'Verifica las variables de entorno en el archivo .env';
        statusCode = 500;
      }
      // Errores específicos de Google Sheets
      else if (error.message.includes('404')) {
        errorMessage = 'Google Sheets no encontrado';
        errorDetails = 'Verifica que el ID del spreadsheet sea correcto';
        statusCode = 404;
      } else if (error.message.includes('403')) {
        errorMessage = 'Acceso denegado a Google Sheets';
        errorDetails = 'Verifica que el spreadsheet sea público para lectura';
        statusCode = 403;
      } else if (error.message.includes('API key')) {
        errorMessage = 'Error de autenticación con Google API';
        errorDetails = 'Verifica que la API Key sea válida';
        statusCode = 401;
      } else if (error.message.includes('network')) {
        errorMessage = 'Error de conexión con Google Sheets';
        errorDetails = 'Verifica tu conexión a internet';
        statusCode = 503;
      }
    }

    return NextResponse.json(
      { 
        error: errorMessage,
        details: errorDetails,
        timestamp: new Date().toISOString()
      },
      { status: statusCode }
    );
  }
} 