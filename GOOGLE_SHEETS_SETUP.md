# Configuración de Google Sheets para FAQs

## 📋 Estructura del Excel

El Google Sheets debe tener la siguiente estructura:

| A (Pregunta) | B (Respuesta) | C (Categoría) |
|---------------|----------------|----------------|
| **Pregunta** | **Respuesta** | **Categoría** |
| ¿Cuáles son los horarios de la residencia? | La residencia está abierta las 24 horas... | Horarios |
| ¿Cómo funciona el sistema de comidas? | El comedor está abierto de lunes a domingo... | Comidas |
| ¿Hay wifi disponible? | Sí, disponemos de wifi gratuito... | Conectividad |

### Reglas importantes:
- ✅ **Fila 1**: Headers (Pregunta, Respuesta, Categoría) - **OBLIGATORIO**
- ✅ **Fila 2+**: Datos de las FAQs
- ✅ **ID automático**: Se genera basado en el número de fila
- ✅ **Categorías opcionales**: Si no hay categoría, se omite
- ✅ **Solo primeras 3 columnas**: Se ignoran columnas adicionales
- ✅ **Nombre de hoja flexible**: Puede llamarse como quieras (Sheet1, Hoja1, FAQs, etc.)

## 🔧 Configuración

### 1. Crear Google Sheets
1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea un nuevo spreadsheet
3. **Nombra la hoja como quieras** (Sheet1, Hoja1, FAQs, etc.)
4. **Añade los headers en la fila 1** (Pregunta, Respuesta, Categoría)
5. Comparte el spreadsheet (cualquier persona con el enlace puede ver)

### 2. Obtener ID del Spreadsheet
El ID está en la URL del spreadsheet:
```
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
```

### 3. Configurar Variables de Entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Google Sheets Configuration
GOOGLE_SHEETS_SPREADSHEET_ID=tu_spreadsheet_id_aqui
GOOGLE_SHEETS_RANGE=NombreDeTuHoja!A:C
GOOGLE_API_KEY=tu_api_key_aqui
```

**Ejemplos de rangos válidos:**
- `Sheet1!A:C` (hoja en inglés)
- `Hoja1!A:C` (hoja en español)
- `FAQs!A:C` (hoja personalizada)
- `Datos!A:C` (cualquier nombre)

### 4. Configurar Google API
1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Crea un nuevo proyecto
3. Habilita Google Sheets API
4. Crea credenciales (API Key)
5. Copia la API Key al archivo `.env.local`

## 🚀 Uso

### Para la Directora:
1. **Añadir FAQ**: Escribe en las columnas A, B, C (empezando desde la fila 2)
2. **Editar FAQ**: Modifica directamente en el Excel
3. **Eliminar FAQ**: Borra la fila completa
4. **Cambiar categoría**: Modifica la columna C

### Para Desarrolladores:
1. **Leer FAQs**: La app lee automáticamente del Excel
2. **Categorías dinámicas**: Se generan automáticamente
3. **Sin base de datos**: Todo se maneja desde Google Sheets

## 📊 Endpoints

### GET /api/faqs
Obtiene todas las FAQs con filtros opcionales:
```
GET /api/faqs?category=Horarios&q=wifi
```

### GET /api/faqs/info
Obtiene información del spreadsheet:
```
GET /api/faqs/info
```

## 🔒 Seguridad

- **Solo lectura**: La app solo lee, no modifica el Excel
- **API Key**: Usa autenticación por API Key
- **Público**: El spreadsheet debe ser público para lectura

## 🐛 Troubleshooting

### Error: "No se pudo cargar las FAQs"
1. Verifica que el SPREADSHEET_ID sea correcto
2. Asegúrate de que el spreadsheet sea público
3. Verifica que la API Key sea válida

### Error: "Rango de Google Sheets inválido"
1. Verifica que el nombre de la hoja sea correcto
2. Asegúrate de que el rango sea válido (ej: `Hoja1!A:C`)
3. Verifica que la hoja exista en el spreadsheet

### Error: "No se encontraron datos"
1. **Verifica que haya headers en la fila 1**
2. Verifica que haya datos en las columnas A, B, C (desde la fila 2)
3. Asegúrate de que no haya filas vacías al principio
4. Verifica que las preguntas y respuestas no estén vacías

### Categorías no aparecen
1. Verifica que haya datos en la columna C
2. Asegúrate de que las categorías no estén vacías
3. Verifica que haya al menos una pregunta por categoría

### Error: "El spreadsheet solo tiene headers"
1. Asegúrate de tener datos en las filas 2, 3, 4, etc.
2. Verifica que no solo tengas la fila de headers
3. Añade al menos una pregunta para que funcione 