import { NextRequest, NextResponse } from 'next/server';
import { getAvailableSheets } from '../../../../services/googleSheetsService';
import { GOOGLE_SHEETS_CONFIG } from '../../../../config/googleSheets';

/**
 * GET /api/faqs/sheets
 * Lista las hojas disponibles en el Google Sheets
 */
export async function GET(request: NextRequest) {
  try {
    const sheets = await getAvailableSheets(GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID);
    
    return NextResponse.json({
      success: true,
      sheets: sheets,
      totalSheets: sheets.length,
      currentRange: GOOGLE_SHEETS_CONFIG.RANGE,
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error al obtener hojas del spreadsheet:', error);
    
    return NextResponse.json(
      { 
        error: 'Error al obtener hojas del spreadsheet',
        details: error instanceof Error ? error.message : 'Error desconocido',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
} 