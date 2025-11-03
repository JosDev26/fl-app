# Guía de Despliegue en Vercel

## 🚀 Opción A: Despliegue con CLI

### 1. Instalar Vercel CLI
```powershell
npm install -g vercel
```

### 2. Login en Vercel
```powershell
vercel login
```

### 3. Desplegar
```powershell
# Para desarrollo (te da una URL de preview)
vercel

# Para producción (tu URL final)
vercel --prod
```

### 4. Configurar variables de entorno
Después del despliegue, agrega las variables de entorno:
```powershell
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

O hazlo desde el dashboard: https://vercel.com/dashboard

### 5. Redesplegar con las variables
```powershell
vercel --prod
```

---

## 🌐 Opción B: Despliegue desde GitHub

### 1. Sube tu código a GitHub
```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### 2. Conecta con Vercel
1. Ve a https://vercel.com
2. Haz clic en **"New Project"**
3. Importa tu repositorio de GitHub
4. Vercel detectará automáticamente que es Next.js

### 3. Configura las variables de entorno
En la configuración del proyecto:
- **NEXT_PUBLIC_SUPABASE_URL**: `https://yxawhlcikaoivcqpbjfl.supabase.co`
- **NEXT_PUBLIC_SUPABASE_ANON_KEY**: `tu_key`

### 4. Deploy
Haz clic en **"Deploy"**

---

## 📝 Después del despliegue

Tu app estará en una URL como: `https://tu-app.vercel.app`

### Actualiza Google Apps Script:
```javascript
const API_URL = 'https://tu-app.vercel.app/api/prueba';
```

### Prueba tu API:
```powershell
curl https://tu-app.vercel.app/api/prueba
```

---

## 🔄 Actualizaciones automáticas

Si usaste la Opción B (GitHub + Vercel):
- Cada vez que hagas `git push`, Vercel desplegará automáticamente
- Los cambios se reflejarán en minutos

---

## 🆘 Solución de problemas

### Error: "Missing environment variables"
- Verifica que agregaste las variables en Vercel Dashboard
- Redesplega después de agregar las variables

### Error: "Build failed"
- Verifica que `npm run build` funcione localmente
- Revisa los logs en Vercel Dashboard

### API no responde
- Verifica que la URL sea correcta
- Prueba con: `https://tu-app.vercel.app/api/prueba`
