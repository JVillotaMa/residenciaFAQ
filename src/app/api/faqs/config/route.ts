import { NextRequest, NextResponse } from 'next/server';
import { validateEnvironmentVariables, getConfigInfo } from '../../../../utils/envValidation';

/**
 * GET /api/faqs/config
 * Verifica la configuración de variables de entorno
 */
export async function GET(request: NextRequest) {
  try {
    const validation = validateEnvironmentVariables();
    const configInfo = getConfigInfo();
    
    return NextResponse.json({
      success: validation.isValid,
      isValid: validation.isValid,
      errors: validation.errors,
      config: configInfo,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error al verificar configuración:', error);
    
    return NextResponse.json(
      { 
        error: 'Error al verificar configuración',
        details: error instanceof Error ? error.message : 'Error desconocido',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
} 