import { getEnvironmentConfig, validateEnvironmentVariables } from '../utils/envValidation';

// Configuración de Google Sheets con validación
export const GOOGLE_SHEETS_CONFIG = (() => {
  try {
    const config = getEnvironmentConfig();
    return {
      SPREADSHEET_ID: config.SPREADSHEET_ID,
      RANGE: config.RANGE, // Opcional - si no se proporciona, usa la primera hoja
      API_KEY: config.API_KEY
    };
  } catch (error) {
    console.error('Error de configuración de Google Sheets:', error);
    
    // En desarrollo, mostrar errores detallados
    if (process.env.NODE_ENV === 'development') {
      const validation = validateEnvironmentVariables();
      console.error('Variables de entorno faltantes:', validation.errors);
    }
    
    // Devolver valores por defecto (causarán error en runtime)
    return {
      SPREADSHEET_ID: process.env.GOOGLE_SHEETS_SPREADSHEET_ID || 'NOT_CONFIGURED',
      RANGE: process.env.GOOGLE_SHEETS_RANGE || undefined, // Opcional
      API_KEY: process.env.GOOGLE_API_KEY || 'NOT_CONFIGURED'
    };
  }
})();

// Estructura esperada del Excel:
// Fila 1: Headers (Pregunta, Respuesta, Categoría)
// Fila 2+: Datos de las FAQs
// 
// El sistema automáticamente:
// - Usa la primera hoja disponible (cualquier nombre)
// - Lee las columnas A, B, C
// - Salta la primera fila (headers)
// - Procesa desde la fila 2 en adelante 