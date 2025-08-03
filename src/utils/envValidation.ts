/**
 * Valida que todas las variables de entorno necesarias estén configuradas
 */
export function validateEnvironmentVariables(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  const requiredVars = [
    'GOOGLE_SHEETS_SPREADSHEET_ID',
    'GOOGLE_API_KEY'
  ];

  // Verificar que todas las variables requeridas existan
  for (const varName of requiredVars) {
    const value = process.env[varName];
    
    if (!value || value === 'your_spreadsheet_id_here' || value === 'your_api_key_here') {
      errors.push(`Variable de entorno faltante o no configurada: ${varName}`);
    }
  }

  // Validaciones específicas
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  if (spreadsheetId && spreadsheetId.length < 20) {
    errors.push('GOOGLE_SHEETS_SPREADSHEET_ID parece ser inválido (muy corto)');
  }

  const apiKey = process.env.GOOGLE_API_KEY;
  if (apiKey && apiKey.length < 20) {
    errors.push('GOOGLE_API_KEY parece ser inválido (muy corto)');
  }

  // El rango es opcional - si se proporciona, validar formato
  const range = process.env.GOOGLE_SHEETS_RANGE;
  if (range && !range.includes('!A:C')) {
    errors.push('GOOGLE_SHEETS_RANGE debe incluir el rango A:C (ej: Sheet1!A:C) o dejarse vacío para usar la primera hoja automáticamente');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Obtiene las variables de entorno con validación
 */
export function getEnvironmentConfig() {
  const validation = validateEnvironmentVariables();
  
  if (!validation.isValid) {
    throw new Error(`Error de configuración:\n${validation.errors.join('\n')}`);
  }

  return {
    SPREADSHEET_ID: process.env.GOOGLE_SHEETS_SPREADSHEET_ID!,
    RANGE: process.env.GOOGLE_SHEETS_RANGE || undefined, // Opcional
    API_KEY: process.env.GOOGLE_API_KEY!
  };
}

/**
 * Verifica si estamos en modo desarrollo
 */
export function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

/**
 * Obtiene información de configuración para debugging
 */
export function getConfigInfo() {
  return {
    spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID ? 'Configurado' : 'No configurado',
    range: process.env.GOOGLE_SHEETS_RANGE || 'Automático (primera hoja)',
    apiKey: process.env.GOOGLE_API_KEY ? 'Configurado' : 'No configurado',
    nodeEnv: process.env.NODE_ENV || 'No configurado'
  };
} 