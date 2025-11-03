# 🔗 Integración Supabase + Google Sheets + AppSheet

Esta aplicación conecta tu base de datos Supabase con Google Sheets para ser usada en AppSheet Core.

## 📋 Tabla de Contenidos
1. [Configuración Inicial](#configuración-inicial)
2. [Probar la API](#probar-la-api)
3. [Configurar Google Sheets](#configurar-google-sheets)
4. [Conectar con AppSheet](#conectar-con-appsheet)
5. [Operaciones CRUD](#operaciones-crud)

---

## 🚀 Configuración Inicial

### 1. Variables de Entorno
Tu archivo `.env.local` ya está configurado con:
```env
NEXT_PUBLIC_SUPABASE_URL=https://yxawhlcikaoivcqpbjfl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key_aqui
```

### 2. Permisos en Supabase
Asegúrate de que la tabla `prueba` tenga los permisos correctos. En Supabase SQL Editor:

```sql
-- Opción A: Desactivar RLS (más simple para desarrollo)
ALTER TABLE prueba DISABLE ROW LEVEL SECURITY;

-- Opción B: Crear políticas (recomendado para producción)
ALTER TABLE prueba ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir todo público" ON prueba
FOR ALL USING (true) WITH CHECK (true);
```

### 3. Iniciar la aplicación
```bash
npm run dev
```

La aplicación estará en `http://localhost:3000`

---

## 🧪 Probar la API

### En la Web
1. Ve a `http://localhost:3000`
2. Scroll hacia abajo hasta el **API Tester**
3. Prueba todas las operaciones CRUD:
   - ✅ GET All (obtener todos)
   - ✅ GET One (obtener uno por ID)
   - ✅ POST (crear nuevo)
   - ✅ PUT (actualizar completo)
   - ✅ PATCH (actualizar parcial)
   - ✅ DELETE (eliminar)

### Con cURL (Opcional)
```bash
# Obtener todos los registros
curl http://localhost:3000/api/prueba

# Crear nuevo registro
curl -X POST http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","edad":25,"prueba":true}'

# Actualizar registro
curl -X PUT http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"id":1,"nombre":"Actualizado","edad":30,"prueba":false}'

# Eliminar registro
curl -X DELETE "http://localhost:3000/api/prueba?id=1"
```

---

## 📊 Configurar Google Sheets

### Paso 1: Crear Google Sheet
1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja: **"FLDB Prueba"**
3. En la primera fila agrega: `ID | Nombre | Edad | Prueba`

### Paso 2: Agregar Apps Script
1. En tu Google Sheet, ve a **Extensiones → Apps Script**
2. Borra el código por defecto
3. Copia todo el contenido del archivo `google-apps-script-sync.js`
4. Pégalo en Apps Script

### Paso 3: Configurar la URL
En el archivo de Apps Script, cambia la línea:
```javascript
const API_URL = 'http://localhost:3000/api/prueba'; // Para desarrollo local
```

**IMPORTANTE:** Para que Google Apps Script pueda acceder a tu localhost, necesitas:

#### Opción A: Usar ngrok (Recomendado)
```bash
# Instalar ngrok: https://ngrok.com/download
ngrok http 3000
```
Esto te dará una URL pública como `https://abc123.ngrok.io`

Actualiza en Apps Script:
```javascript
const API_URL = 'https://abc123.ngrok.io/api/prueba';
```

#### Opción B: Desplegar en Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel --prod
```

Actualiza en Apps Script:
```javascript
const API_URL = 'https://tu-app.vercel.app/api/prueba';
```

### Paso 4: Guardar y Autorizar
1. **Guardar** el proyecto (Ctrl + S)
2. Ejecuta la función `testAPI` para probar la conexión
3. Autoriza los permisos cuando te lo pida Google

### Paso 5: Usar el Menú
Recarga tu Google Sheet. Verás un nuevo menú: **🔄 Supabase Sync**

Opciones disponibles:
- **📥 Actualizar desde Supabase**: Trae datos de Supabase a Sheets
- **📤 Enviar nuevos a Supabase**: Envía filas nuevas (sin ID) a Supabase
- **✏️ Actualizar registro**: Actualiza un registro existente
- **🗑️ Eliminar registro**: Elimina un registro por fila
- **🔄 Sincronización completa**: Envía nuevos y actualiza todo
- **⚙️ Configurar sincronización automática**: Activa sync cada 5 minutos

### Paso 6: Primera Sincronización
1. Haz clic en **🔄 Supabase Sync → 📥 Actualizar desde Supabase**
2. Espera unos segundos
3. ¡Deberías ver tus datos de Supabase en la hoja!

### Paso 7: Sincronización Automática (Opcional)
1. En el menú **🔄 Supabase Sync**
2. Selecciona **⚙️ Configurar sincronización automática**
3. Confirma cuando te pregunte
4. Ahora los datos se sincronizarán automáticamente cada 5 minutos

---

## 📱 Conectar con AppSheet

### Paso 1: Crear App en AppSheet
1. Ve a [AppSheet](https://www.appsheet.com)
2. Haz clic en **"Create" → "App" → "Start with existing data"**

### Paso 2: Seleccionar Fuente de Datos
1. Selecciona **Google Sheets**
2. Busca y selecciona tu hoja **"FLDB Prueba"**
3. AppSheet detectará automáticamente la estructura

### Paso 3: Configurar Columnas
AppSheet reconocerá:
- **ID**: Número (Key)
- **Nombre**: Texto
- **Edad**: Número
- **Prueba**: Sí/No

### Paso 4: Personalizar la App
1. **Data**: Verifica que las columnas estén correctas
2. **UX**: Personaliza las vistas (Table, Card, etc.)
3. **Behavior**: Agrega acciones personalizadas si necesitas
4. **Preview**: Prueba la app en el simulador

### Paso 5: Publicar
1. Haz clic en **"Share"** o **"Deploy"**
2. Genera el link de la app
3. ¡Listo! Tu app está conectada a Supabase vía Google Sheets

---

## 🔄 Operaciones CRUD

### Desde la Web (Next.js)
- ✅ Ver datos en la tabla principal
- ✅ Agregar nuevos registros con el formulario
- ✅ Probar todas las operaciones en el API Tester

### Desde Google Sheets
- ✅ **Ver**: Sincroniza desde Supabase
- ✅ **Agregar**: Escribe una nueva fila sin ID y usa "Enviar a Supabase"
- ✅ **Actualizar**: Modifica una fila existente y usa "Actualizar registro"
- ✅ **Eliminar**: Usa la opción "Eliminar registro" del menú

### Desde AppSheet
- ✅ **Ver**: Los datos se sincronizan automáticamente
- ✅ **Agregar**: Usa el botón "+" en la app
- ✅ **Editar**: Toca un registro y modifícalo
- ✅ **Eliminar**: Desliza o usa la acción de eliminar

**NOTA:** Los cambios en AppSheet van primero a Google Sheets. Usa el menú de sincronización para enviarlos a Supabase.

---

## 📁 Estructura de Archivos

```
fl-app/
├── app/
│   ├── api/
│   │   └── prueba/
│   │       └── route.ts          # ✨ API endpoints CRUD
│   ├── components/
│   │   └── APITester.tsx         # 🧪 Componente de pruebas
│   ├── page.tsx                  # 🏠 Página principal
│   └── layout.tsx
├── lib/
│   └── supabase.ts               # 🔧 Cliente de Supabase
├── .env.local                     # 🔐 Variables de entorno
├── google-apps-script-sync.js    # 📊 Script para Google Sheets
├── API_DOCUMENTATION.md          # 📖 Documentación de la API
└── INTEGRATION_GUIDE.md          # 📘 Esta guía
```

---

## 🐛 Solución de Problemas

### Error: "Error cargando datos"
- ✅ Verifica que las credenciales en `.env.local` sean correctas
- ✅ Asegúrate de que la tabla `prueba` exista en Supabase
- ✅ Configura los permisos RLS en Supabase

### Error en Google Sheets: "Error de conexión"
- ✅ Verifica que la URL del API sea correcta
- ✅ Si usas localhost, necesitas ngrok o Vercel
- ✅ Asegúrate de haber autorizado los permisos en Apps Script

### AppSheet no actualiza datos
- ✅ Ejecuta la sincronización manual en Google Sheets
- ✅ Verifica que la sincronización automática esté activa
- ✅ En AppSheet, ve a "Data" y haz clic en "Regenerate Structure"

### La API no responde
- ✅ Verifica que `npm run dev` esté corriendo
- ✅ Comprueba la consola por errores
- ✅ Prueba la API con el API Tester en la página

---

## 🎯 Flujo de Datos

```
┌─────────────┐      ┌──────────────┐      ┌───────────────┐      ┌──────────┐
│   Supabase  │ ←──→ │   Next.js    │ ←──→ │ Google Sheets │ ←──→ │ AppSheet │
│  (Database) │      │  (API/Web)   │      │  (Sync Layer) │      │   (App)  │
└─────────────┘      └──────────────┘      └───────────────┘      └──────────┘
     ↑                      ↑                       ↑                    ↑
     │                      │                       │                    │
   Directo              Formulario              Apps Script          Usuarios
                        & API Tester                Menu              Finales
```

---

## ✅ Checklist de Configuración

- [ ] Supabase configurado con tabla `prueba`
- [ ] Permisos RLS configurados en Supabase
- [ ] `.env.local` con credenciales correctas
- [ ] App Next.js corriendo (`npm run dev`)
- [ ] API funcionando (probado con API Tester)
- [ ] Google Sheet creado con encabezados
- [ ] Apps Script configurado y autorizado
- [ ] URL de API actualizada en Apps Script
- [ ] Primera sincronización exitosa
- [ ] AppSheet conectado al Google Sheet
- [ ] App de AppSheet funcionando

---

## 🆘 Soporte

Si tienes problemas:
1. Revisa la consola de desarrollo (F12 en el navegador)
2. Revisa los logs de Apps Script (en el editor: Ver → Registros)
3. Verifica la documentación en `API_DOCUMENTATION.md`

---

¡Todo listo! Ahora tienes una integración completa Supabase → Next.js → Google Sheets → AppSheet 🎉
