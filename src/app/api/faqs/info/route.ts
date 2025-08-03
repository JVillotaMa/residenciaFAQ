import { NextRequest, NextResponse } from 'next/server';
import { getSpreadsheetInfo } from '../../../../services/googleSheetsService';
import { GOOGLE_SHEETS_CONFIG } from '../../../../config/googleSheets';

/**
 * GET /api/faqs/info
 * Obtiene información del Google Sheets
 */
export async function GET(request: NextRequest) {
  try {
    const info = await getSpreadsheetInfo(GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID);
    
    return NextResponse.json({
      success: true,
      spreadsheet: {
        title: info.title,
        sheets: info.sheets,
        lastModified: info.lastModified
      },
      config: {
        range: GOOGLE_SHEETS_CONFIG.RANGE,
        spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID
      }
    });

  } catch (error) {
    console.error('Error al obtener información del spreadsheet:', error);
    
    return NextResponse.json(
      { 
        error: 'Error al obtener información del Google Sheets',
        details: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    );
  }
} 