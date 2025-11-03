# 🚀 Quick Start - Conectar AppSheet con Supabase

## ⚡ Pasos Rápidos

### 1️⃣ Verifica que tu app esté corriendo
```bash
npm run dev
```
✅ Abre http://localhost:3000 y prueba el **API Tester** al final de la página

---

### 2️⃣ Expón tu API con una URL pública

⚠️ **IMPORTANTE:** Google Apps Script NO puede acceder a `localhost`. Necesitas una URL pública.

#### Opción A: ngrok (Desarrollo - Más rápido) ⚡

1. **Descarga ngrok:** https://ngrok.com/download
2. **Ejecuta:**
   ```bash
   ngrok http 3000
   ```
3. **Copia la URL:** `https://abc123.ngrok.io`

**NOTA:** La URL de ngrok cambia cada vez que lo reinicias (en la versión gratuita)

#### Opción B: Vercel (Producción - Recomendado) 🚀

```bash
npm install -g vercel
vercel login
vercel --prod
```

**Ventaja:** URL permanente que no cambia

👉 **Ver guía completa:** `VERCEL_DEPLOY.md`

---

### 3️⃣ Configura Google Sheet

1. Crea un nuevo Google Sheet
2. Primera fila: `ID | Nombre | Edad | Prueba`
3. Ve a **Extensiones → Apps Script**
4. Copia el código de `google-apps-script-sync.js`
5. **IMPORTANTE:** Cambia esta línea:
   ```javascript
   const API_URL = 'https://abc123.ngrok.io/api/prueba';  // Tu URL de ngrok
   ```
6. Guarda (Ctrl+S)
7. Ejecuta la función `testAPI` y autoriza permisos
8. Recarga el Google Sheet

---

### 4️⃣ Sincroniza los datos

En tu Google Sheet, usa el menú **🔄 Supabase Sync**:
- **📥 Actualizar desde Supabase** → Trae todos los datos

¡Deberías ver tus datos!

---

### 5️⃣ Activa sincronización automática (Opcional)

En el menú **🔄 Supabase Sync**:
- **⚙️ Configurar sincronización automática**
- Se sincronizará cada 5 minutos automáticamente

---

### 6️⃣ Conecta AppSheet

1. Ve a https://www.appsheet.com
2. **Create → App → Start with existing data**
3. Selecciona tu Google Sheet
4. ¡Listo! Tu app está conectada

---

## 📋 Operaciones Disponibles

### Desde Google Sheets (Menú 🔄 Supabase Sync):
- **📥 Actualizar desde Supabase** - Traer datos
- **📤 Enviar nuevos a Supabase** - Enviar filas sin ID
- **✏️ Actualizar registro** - Modificar un registro
- **🗑️ Eliminar registro** - Eliminar por fila
- **🔄 Sincronización completa** - Todo en uno

---

## 🔍 Probar la API directamente

### En tu navegador:
Ve a http://localhost:3000 y usa el **API Tester** (al final de la página)

### Con cURL:
```bash
# Ver todos
curl http://localhost:3000/api/prueba

# Crear
curl -X POST http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","edad":25,"prueba":true}'

# Actualizar
curl -X PUT http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"id":1,"nombre":"Updated","edad":30,"prueba":false}'

# Eliminar
curl -X DELETE "http://localhost:3000/api/prueba?id=1"
```

---

## 🎯 Flujo de Trabajo

```
1. Supabase (Base de datos principal)
   ↕️
2. Next.js API (Tu app local)
   ↕️
3. Google Sheets (Capa intermedia)
   ↕️
4. AppSheet (App para usuarios)
```

---

## 📚 Archivos Importantes

- `app/api/prueba/route.ts` - API endpoints
- `google-apps-script-sync.js` - Script para copiar en Google
- `INTEGRATION_GUIDE.md` - Guía completa
- `API_DOCUMENTATION.md` - Documentación de la API

---

## ⚠️ Importante

Para **producción**, despliega en Vercel:
```bash
npm i -g vercel
vercel --prod
```

Y actualiza la URL en Apps Script.

---

¡Eso es todo! 🎉
