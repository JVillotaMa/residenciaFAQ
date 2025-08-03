import { AlertTriangle, RefreshCw, Settings } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  details?: string;
}

export default function ErrorMessage({ message, details }: ErrorMessageProps) {
  const isGoogleSheetsError = message.includes('Google Sheets') || message.includes('spreadsheet');
  const isConfigError = message.includes('configuración') || message.includes('variables de entorno');
  
  return (
    <div className="flex flex-col items-center justify-center py-8 md:py-12 px-4">
      <div className="bg-white border border-[#009EE0] p-6 md:p-8 max-w-md mx-auto text-center rounded-lg flex flex-col">
        <AlertTriangle className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 text-[#009EE0]" />
        
        <h3 className="text-base md:text-lg font-medium text-[#009EE0] mb-2">
          {isConfigError ? 'Error de Configuración' : 
           isGoogleSheetsError ? 'Error de Google Sheets' : 
           'Error al cargar las preguntas'}
        </h3>
        
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
          {message}
        </p>

        {details && (
          <div className="bg-gray-50 p-3 md:p-4 rounded mb-4 md:mb-6">
            <p className="text-xs md:text-sm text-gray-500">
              <strong>Detalles:</strong> {details}
            </p>
          </div>
        )}

        {isConfigError && (
          <div className="bg-red-50 border border-red-200 p-3 md:p-4 rounded mb-4 md:mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <Settings className="w-4 h-4 text-red-600" />
              <p className="text-xs md:text-sm text-red-800 font-medium">
                Variables de entorno faltantes
              </p>
            </div>
            <ul className="text-xs md:text-sm text-red-700 text-left space-y-1">
              <li>• GOOGLE_SHEETS_SPREADSHEET_ID</li>
              <li>• GOOGLE_SHEETS_RANGE</li>
              <li>• GOOGLE_API_KEY</li>
            </ul>
            <p className="text-xs text-red-600 mt-2">
              Crea un archivo .env en la raíz del proyecto
            </p>
          </div>
        )}

        {isGoogleSheetsError && !isConfigError && (
          <div className="bg-yellow-50 border border-yellow-200 p-3 md:p-4 rounded mb-4 md:mb-6">
            <p className="text-xs md:text-sm text-yellow-800">
              <strong>Posibles soluciones:</strong>
            </p>
            <ul className="text-xs md:text-sm text-yellow-700 mt-2 text-left">
              <li>• Verifica que el Google Sheets sea público</li>
              <li>• Comprueba que la API Key sea correcta</li>
              <li>• Asegúrate de que haya datos en las columnas A, B, C</li>
            </ul>
          </div>
        )}
        
        <button
          onClick={() => window.location.reload()}
          className="bg-[#009EE0] hover:bg-[#0088cc] text-white font-medium py-2 px-4 md:px-6 transition-colors rounded flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Intentar de nuevo</span>
        </button>
      </div>
    </div>
  );
} 