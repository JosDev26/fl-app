# ⚡ Sincronización Instantánea al Editar

## 🎯 Cómo funciona

Cuando activas **Sync al Editar**, cada vez que cambies una celda en Google Sheets:
1. ⚡ Los cambios se envían **INMEDIATAMENTE** a Supabase
2. 🔄 Tu página web se actualizará (si tienes auto-refresh activo)
3. ✅ Todo es automático, sin botones ni menús

## 🚀 Activar Sync Instantáneo

### Paso 1: Actualiza el script
1. Copia el código actualizado de `google-apps-script-sync.js`
2. Pégalo en **Extensiones → Apps Script**
3. **Guarda** (Ctrl+S)

### Paso 2: Recarga el Google Sheet
Cierra y abre el archivo o presiona **F5**

### Paso 3: Activa la sincronización
1. Ve al menú **🔄 Supabase Sync**
2. Haz clic en **🔥 Activar sync al editar**
3. Confirma con **Sí**

### Paso 4: ¡Pruébalo!
1. Cambia cualquier celda (ej: "Pedro" → "Alana")
2. Los cambios se envían **instantáneamente** a Supabase
3. La web se actualizará en pocos segundos

## 📊 Ejemplo en acción

### Antes:
```
ID | Nombre | Edad | Prueba
1  | Pedro  | 25   | Sí
```

### Editas la celda "Pedro" → "Alana"

### Después (automáticamente):
```
ID | Nombre | Edad | Prueba
1  | Alana  | 25   | Sí
```
✅ Cambio sincronizado a Supabase
🔄 Web actualizada en 5 segundos

---

## 🎮 Funciones del Menú Actualizado

### 🔥 Activar sync al editar
- Activa la sincronización instantánea
- Cada edición se envía automáticamente a Supabase

### ⏸️ Desactivar sync al editar
- Desactiva la sincronización automática
- Vuelve al modo manual

### ⚙️ Configurar sync automático
- Sincronización periódica (1, 5, 10, 15, 30 minutos)
- Independiente del sync al editar
- Útil para verificar cambios externos

### 🛑 Desactivar sync automático
- Detiene la sincronización periódica
- No afecta el sync al editar

---

## 💡 Recomendaciones

### Para editar frecuentemente:
✅ **Activar sync al editar** (instantáneo)
✅ **Auto-refresh en web** cada 5 segundos
❌ No necesitas sync automático por tiempo

### Para ver cambios de otros:
✅ **Sync automático** cada 1 minuto
✅ **Auto-refresh en web** cada 5 segundos
⚠️ Puedes combinar con sync al editar

### Flujo completo recomendado:

```
🔥 Sync al editar: ACTIVADO
⚙️ Sync automático: 1 minuto (para cambios externos)
🔄 Auto-refresh web: 5 segundos
```

---

## 🎯 Casos de Uso

### Caso 1: Editas "Pedro" → "Alana"
```
1. Editas celda en Google Sheets
   ↓ (instantáneo)
2. onEdit detecta el cambio
   ↓ (instantáneo)
3. Se envía a Supabase vía API
   ↓ (5 segundos)
4. La web se actualiza automáticamente
```

**Tiempo total:** ~5 segundos

### Caso 2: Agregas nueva fila
```
1. Escribes nombre en celda sin ID
   ↓ (instantáneo)
2. onEdit crea nuevo registro
   ↓ (instantáneo)
3. Se obtiene ID de Supabase
   ↓ (instantáneo)
4. Se actualiza celda con el ID
   ↓ (5 segundos)
5. La web muestra el nuevo registro
```

**Tiempo total:** ~5 segundos

### Caso 3: Alguien agrega desde la web
```
1. Usuario agrega desde web
   ↓ (instantáneo)
2. Se guarda en Supabase
   ↓ (1 minuto - sync automático)
3. Google Sheets se actualiza
   ↓ (instantáneo)
4. AppSheet ve los cambios
```

**Tiempo total:** ~1 minuto

---

## ⚠️ Consideraciones

### ✅ Ventajas:
- ⚡ Cambios instantáneos
- 🔄 Sincronización bidireccional
- 🎯 No necesitas hacer nada extra
- 📱 Funciona con AppSheet

### ⚠️ Ten en cuenta:
- Cada edición hace una llamada a la API
- Si editas muchas celdas rápido, habrá múltiples llamadas
- Mejor editar y luego esperar a que sincronice
- Los límites de Google Apps Script aplican

### 🛡️ Protección incluida:
- ✅ Solo sincroniza si está en la hoja correcta
- ✅ Ignora ediciones en encabezados
- ✅ Maneja errores silenciosamente (no interrumpe tu trabajo)
- ✅ Puedes desactivarlo cuando quieras

---

## 🧪 Probar la Funcionalidad

### Test 1: Actualizar registro existente
1. Activa sync al editar
2. Cambia cualquier celda de un registro con ID
3. Espera 5 segundos
4. Verifica en la web que cambió

### Test 2: Crear nuevo registro
1. Activa sync al editar
2. En una fila nueva, escribe un nombre (sin ID)
3. El ID aparecerá automáticamente
4. Espera 5 segundos
5. Verifica en la web

### Test 3: Sincronización completa
1. Agrega algo desde la web
2. Espera que el sync automático lo traiga a Sheets (~1 minuto)
3. Edita ese registro en Sheets
4. Verifica que se actualizó en la web (~5 segundos)

---

## 🚨 Solución de Problemas

### Los cambios no se sincronizan
1. Verifica que "🔥 Activar sync al editar" esté activo
2. Ve a **Ver → Registros** en Apps Script
3. Busca errores en los logs

### El ID no aparece en filas nuevas
1. Verifica que el nombre esté escrito
2. Verifica que la URL de API sea correcta
3. Prueba con **🧪 Probar conexión**

### La web no se actualiza
1. Verifica que auto-refresh esté activo en la web
2. Refresca manualmente la página
3. Verifica que no haya errores en consola (F12)

---

## 📈 Configuración Óptima

### En Google Sheets:
- 🔥 **Sync al editar:** ACTIVADO
- ⚙️ **Sync automático:** 1 minuto
- 📊 **Hoja:** "Prueba"

### En la Web:
- 🔄 **Auto-refresh:** ACTIVADO
- ⏱️ **Intervalo:** 5 segundos
- 🌐 **URL:** Tu Vercel URL

### Resultado:
```
Editas en Sheets → Web actualizada en ~5 segundos
Agregas en Web → Sheets actualizado en ~1 minuto
```

---

¡Ahora tienes sincronización instantánea en ambas direcciones! 🎉
