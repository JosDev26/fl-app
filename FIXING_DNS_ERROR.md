# ❌ ERROR: "DNS error: http://localhost:3000/api/prueba"

## 🔍 ¿Por qué ocurre este error?

Google Apps Script se ejecuta en los **servidores de Google**, no en tu computadora. Por eso **NO puede acceder a `localhost`** (tu computadora local).

```
❌ NO FUNCIONA:
Tu Computadora (localhost:3000) ← Google Servers (Apps Script)

✅ SÍ FUNCIONA:
Internet (URL pública) ← Google Servers (Apps Script)
```

## ✅ SOLUCIÓN RÁPIDA: Usa ngrok

### Paso 1: Descarga ngrok
👉 https://ngrok.com/download

- Descarga el ejecutable para Windows
- Descomprime el archivo
- Mueve `ngrok.exe` a una carpeta conveniente

### Paso 2: Ejecuta tu app Next.js
```powershell
npm run dev
```
✅ Debe estar corriendo en http://localhost:3000

### Paso 3: Abre una NUEVA terminal y ejecuta ngrok
```powershell
ngrok http 3000
```

### Paso 4: Copia la URL que te da ngrok
Verás algo como esto:
```
Forwarding    https://abc123.ngrok.io -> http://localhost:3000
```

**Copia** la URL: `https://abc123.ngrok.io`

### Paso 5: Actualiza Google Apps Script

Ve a tu Google Sheet → **Extensiones → Apps Script**

Busca esta línea al inicio:
```javascript
const API_URL = 'http://localhost:3000/api/prueba';
```

**Cámbiala por:**
```javascript
const API_URL = 'https://abc123.ngrok.io/api/prueba';
```

### Paso 6: Guarda y prueba
1. Guarda el script (Ctrl+S)
2. Recarga tu Google Sheet
3. Ve al menú **🔄 Supabase Sync → 📥 Actualizar desde Supabase**
4. ¡Debería funcionar! ✅

---

## ⚠️ IMPORTANTE sobre ngrok (versión gratuita)

- ✅ **Funciona perfectamente** para desarrollo
- ⚠️ **La URL cambia** cada vez que reinicias ngrok
- ⚠️ Debes actualizar la URL en Apps Script cada vez

**Cada vez que cierres ngrok y lo vuelvas a abrir:**
1. Obtendrás una URL diferente (ej: `https://xyz789.ngrok.io`)
2. Debes actualizar Apps Script con la nueva URL

---

## 🚀 SOLUCIÓN PERMANENTE: Despliega en Vercel

Para una URL que **NO cambie nunca**:

### Opción 1: CLI (Rápido)
```powershell
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Desplegar
vercel --prod
```

### Opción 2: GitHub + Vercel (Recomendado)
1. Sube tu código a GitHub
2. Conecta el repositorio en https://vercel.com
3. Vercel desplegará automáticamente

**Resultado:** Una URL permanente como `https://tu-app.vercel.app`

👉 **Ver guía completa:** `VERCEL_DEPLOY.md`

---

## 🧪 Verificar que funciona

### 1. Prueba tu URL en el navegador:
```
https://abc123.ngrok.io/api/prueba
```

Deberías ver JSON con tus datos.

### 2. Prueba desde PowerShell:
```powershell
curl https://abc123.ngrok.io/api/prueba
```

### 3. Si ambos funcionan, actualiza Apps Script y prueba.

---

## 📋 Checklist de Solución

- [ ] ngrok descargado e instalado
- [ ] `npm run dev` corriendo en terminal 1
- [ ] `ngrok http 3000` corriendo en terminal 2
- [ ] URL de ngrok copiada
- [ ] Apps Script actualizado con nueva URL
- [ ] Script guardado (Ctrl+S)
- [ ] Google Sheet recargado
- [ ] Probado con el menú de Supabase Sync

---

## 🆘 Si aún no funciona

### Verifica en Apps Script (Ver → Registros):
- ¿Qué URL está intentando usar?
- ¿Qué error específico aparece?

### Verifica ngrok:
- ¿Está corriendo?
- ¿La URL en Apps Script coincide EXACTAMENTE con la de ngrok?

### Verifica tu app:
- ¿`npm run dev` está corriendo?
- ¿http://localhost:3000/api/prueba funciona en tu navegador?

---

¡Eso debería resolver el problema! 🎉
