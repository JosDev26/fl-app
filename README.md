# 🔗 FL-App - Integración Supabase + Google Sheets + AppSheet

Aplicación Next.js que conecta Supabase con Google Sheets para crear apps en AppSheet Core, sin usar Zapier, Make ni n8n.

## ✨ Características

- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ API REST para integración con Google Sheets
- ✅ Interfaz web para gestión de datos
- ✅ Componente de pruebas interactivo (API Tester)
- ✅ Sincronización bidireccional con Google Sheets
- ✅ Compatible con AppSheet Core

## 🚀 Inicio Rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
El archivo `.env.local` ya está configurado con tus credenciales de Supabase.

### 3. Iniciar aplicación
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 4. Conectar con Google Sheets y AppSheet
👉 **Lee el archivo [`QUICK_START.md`](QUICK_START.md)** para la guía paso a paso.

⚠️ **IMPORTANTE:** Google Apps Script no puede acceder a `localhost`. Necesitas:
- **ngrok** (desarrollo): https://ngrok.com
- **Vercel** (producción): Ver [`VERCEL_DEPLOY.md`](VERCEL_DEPLOY.md)

## 📚 Documentación

- 📖 **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Referencia completa de la API
- 📘 **[INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)** - Guía detallada de integración
- ⚡ **[QUICK_START.md](QUICK_START.md)** - Inicio rápido
- 🚀 **[VERCEL_DEPLOY.md](VERCEL_DEPLOY.md)** - Despliegue en Vercel

## 🎯 Estructura del Proyecto

```
fl-app/
├── app/
│   ├── api/
│   │   └── prueba/
│   │       └── route.ts          # API endpoints CRUD
│   ├── components/
│   │   └── APITester.tsx         # Componente de pruebas
│   ├── page.tsx                  # Página principal
│   └── layout.tsx
├── lib/
│   └── supabase.ts               # Cliente de Supabase
├── .env.local                     # Variables de entorno
├── google-apps-script-sync.js    # Script para Google Sheets
└── docs/                          # Documentación
```

## 🔧 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/prueba` | Obtener todos los registros |
| GET | `/api/prueba?id=1` | Obtener un registro |
| POST | `/api/prueba` | Crear nuevo registro |
| PUT | `/api/prueba` | Actualizar registro completo |
| PATCH | `/api/prueba` | Actualizar parcialmente |
| DELETE | `/api/prueba?id=1` | Eliminar registro |

## 🧪 Probar la API

### En la Web
Ve a [http://localhost:3000](http://localhost:3000) y usa el **API Tester** al final de la página.

### Con PowerShell
```powershell
.\test-api.ps1
```

### Con cURL
```bash
# Obtener todos
curl http://localhost:3000/api/prueba

# Crear
curl -X POST http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","edad":25,"prueba":true}'
```

## 📊 Base de Datos (Supabase)

**Tabla:** `prueba`

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | int8 | ID único (auto-incrementable) |
| nombre | text | Nombre del registro |
| edad | int2 | Edad |
| prueba | bool | Campo booleano |

## 🔄 Flujo de Datos

```
Supabase ↔️ Next.js API ↔️ Google Sheets ↔️ AppSheet
```

## 🛠️ Tecnologías

- **[Next.js 16](https://nextjs.org/)** - Framework React
- **[Supabase](https://supabase.com/)** - Base de datos PostgreSQL
- **[Google Apps Script](https://developers.google.com/apps-script)** - Automatización de Google Sheets
- **[AppSheet](https://www.appsheet.com/)** - Plataforma no-code

## 📝 Scripts Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Construir para producción
npm start        # Iniciar servidor de producción
npm run lint     # Ejecutar linter
```

## 🐛 Solución de Problemas

### Error: "DNS error: http://localhost:3000"
- Google Apps Script no puede acceder a localhost
- Usa **ngrok** o despliega en **Vercel**

### Error: "Error cargando datos"
- Verifica credenciales en `.env.local`
- Configura permisos RLS en Supabase

### Más ayuda
Revisa la sección de solución de problemas en [`INTEGRATION_GUIDE.md`](INTEGRATION_GUIDE.md)

## 📄 Licencia

Este proyecto es de código abierto.

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.

---

**Desarrollado con ❤️ usando Next.js y Supabase**
