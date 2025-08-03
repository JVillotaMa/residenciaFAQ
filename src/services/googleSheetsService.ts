import { google } from 'googleapis';
import { FAQ } from '../types/faq';

function getGoogleSheetsClient() {
  // Para API Key, usamos autenticación simple
  return google.sheets({ 
    version: 'v4',
    auth: process.env.GOOGLE_API_KEY
  });
}

/**
 * Obtiene el nombre de la primera hoja del spreadsheet
 */
async function getFirstSheetName(spreadsheetId: string): Promise<string> {
  try {
    const sheets = getGoogleSheetsClient();
    const response = await sheets.spreadsheets.get({
      spreadsheetId,
    });
    
    const firstSheet = response.data.sheets?.[0];
    if (!firstSheet?.properties?.title) {
      throw new Error('No se encontraron hojas en el spreadsheet');
    }
    
    return firstSheet.properties.title;
  } catch (error) {
    console.error('Error al obtener la primera hoja:', error);
    throw new Error('No se pudo obtener información del spreadsheet');
  }
}

export async function getFAQsFromGoogleSheets(
  spreadsheetId: string,
  range?: string // Ahora es opcional
): Promise<FAQ[]> {
  try {
    console.log(`Intentando conectar con Google Sheets...`);
    console.log(`Spreadsheet ID: ${spreadsheetId}`);
    
    // Si no se proporciona rango, usar la primera hoja automáticamente
    let actualRange = range;
    if (!actualRange) {
      const firstSheetName = await getFirstSheetName(spreadsheetId);
      actualRange = `${firstSheetName}!A:C`;
      console.log(`Usando primera hoja automáticamente: ${firstSheetName}`);
    }
    
    console.log(`Rango final: ${actualRange}`);
    
    const sheets = getGoogleSheetsClient();
    
    console.log(`Haciendo petición a Google Sheets API...`);
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: actualRange,
    });

    console.log(`Respuesta recibida de Google Sheets`);
    const rows = response.data.values;
    
    console.log(`Número de filas recibidas: ${rows ? rows.length : 0}`);
    
    if (!rows || rows.length < 2) { // At least 2 rows: headers + 1 data row
      console.log('El spreadsheet solo tiene headers o está vacío, no hay datos');
      throw new Error('El spreadsheet está vacío o solo contiene headers. Añade al menos una pregunta en las filas 2, 3, 4, etc.');
    }

    console.log(`Procesando ${rows.length - 1} filas de datos (excluyendo headers)`);
    
    const faqs: FAQ[] = [];
    for (let i = 1; i < rows.length; i++) { // Start from index 1 to skip headers
      const row = rows[i];
      console.log(`Procesando fila ${i + 1}:`, row);
      
      if (row && row.length >= 3) {
        const [pregunta, respuesta, categoria] = row;
        if (pregunta && respuesta && pregunta.trim() && respuesta.trim()) {
          faqs.push({
            id: (i + 1).toString(), // ID based on row number (starting from 2)
            pregunta: pregunta.trim(),
            respuesta: respuesta.trim(),
            categoria: categoria && categoria.trim() ? categoria.trim() : undefined
          });
          console.log(`FAQ añadida: ${pregunta.substring(0, 50)}...`);
        } else {
          console.log(`Fila ${i + 1} ignorada: pregunta o respuesta vacía`);
        }
      } else {
        console.log(`Fila ${i + 1} ignorada: no tiene 3 columnas`);
      }
    }
    
    console.log(`Se cargaron ${faqs.length} FAQs desde Google Sheets (rango: ${actualRange})`);
    return faqs;
    
  } catch (error) {
    console.error('Error detallado al leer Google Sheets:', error);
    
    if (error instanceof Error) {
      const errorMessage = error.message;
      
      if (errorMessage.includes('Unable to parse range')) {
        throw new Error(`Rango de Google Sheets inválido. Verifica que el spreadsheet tenga al menos una hoja`);
      } else if (errorMessage.includes('404')) {
        throw new Error(`Google Sheets no encontrado. Verifica que el ID del spreadsheet sea correcto: ${spreadsheetId}`);
      } else if (errorMessage.includes('403')) {
        throw new Error(`Acceso denegado al Google Sheets. Verifica que el spreadsheet sea público para lectura. Ve a Compartir → Cualquier persona con el enlace puede ver`);
      } else if (errorMessage.includes('API key')) {
        throw new Error(`Error de autenticación con Google API. Verifica que la API Key sea válida y que Google Sheets API esté habilitada`);
      } else if (errorMessage.includes('network')) {
        throw new Error(`Error de conexión con Google Sheets. Verifica tu conexión a internet`);
      } else if (errorMessage.includes('spreadsheet está vacío')) {
        throw new Error(errorMessage);
      } else if (errorMessage.includes('Could not load the default credentials')) {
        throw new Error(`Error de autenticación: No se pudo cargar las credenciales por defecto. Verifica que la API Key esté configurada correctamente en las variables de entorno.`);
      } else {
        throw new Error(`Error de Google Sheets: ${errorMessage}`);
      }
    }
    
    throw new Error('No se pudo cargar las FAQs desde Google Sheets. Error desconocido.');
  }
}

export async function getSpreadsheetInfo(spreadsheetId: string) {
  try {
    const sheets = getGoogleSheetsClient();
    const response = await sheets.spreadsheets.get({
      spreadsheetId,
    });
    return {
      title: response.data.properties?.title,
      sheets: response.data.sheets?.map(sheet => sheet.properties?.title),
      firstSheet: response.data.sheets?.[0]?.properties?.title,
      lastModified: new Date().toISOString() // Fallback as API doesn't provide this directly
    };
  } catch (error) {
    console.error('Error al obtener información del spreadsheet:', error);
    throw error;
  }
}

export async function getAvailableSheets(spreadsheetId: string): Promise<string[]> {
  try {
    const sheets = getGoogleSheetsClient();
    const response = await sheets.spreadsheets.get({
      spreadsheetId,
    });
    return response.data.sheets?.map(sheet => sheet.properties?.title || '') || [];
  } catch (error) {
    console.error('Error al obtener hojas del spreadsheet:', error);
    throw error;
  }
} 