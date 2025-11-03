# 🔄 Actualización Automática en Tiempo Real

## 📋 Opciones Disponibles

### **Opción 1: Trigger Automático (Más Simple) ⏰**

Google Apps Script sincroniza periódicamente desde Supabase.

#### Ventajas:
- ✅ Fácil de configurar
- ✅ No requiere configuración en Supabase
- ✅ Funciona inmediatamente

#### Desventajas:
- ⚠️ Hay un retraso (1-30 minutos según configuración)
- ⚠️ Consume cuota de Google Apps Script

#### Configuración:

1. En tu Google Sheet, ve al menú **🔄 Supabase Sync**
2. Selecciona **⚙️ Configurar sync automático**
3. Elige el intervalo (1, 5, 10, 15 o 30 minutos)
4. ¡Listo! Los datos se sincronizarán automáticamente

**Recomendado:** 1 minuto para casi tiempo real

---

### **Opción 2: Webhooks de Supabase (Tiempo Real) 🚀**

Supabase notifica a tu app inmediatamente cuando hay cambios.

#### Ventajas:
- ✅ Actualización instantánea (< 1 segundo)
- ✅ No consume cuota de ejecuciones
- ✅ Más eficiente

#### Desventajas:
- ⚠️ Requiere configuración en Supabase
- ⚠️ Solo disponible en plan Pro o superior de Supabase

#### Configuración:

##### 1. Crear un webhook secret
```bash
# Genera un secret aleatorio
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

##### 2. Agregar a Vercel
```bash
vercel env add WEBHOOK_SECRET
# Pega el secret generado
vercel --prod
```

##### 3. Configurar en Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Ve a **Database → Webhooks**
3. Haz clic en **Create a new webhook**

4. Configura:
   - **Name**: `sync-to-sheets`
   - **Table**: `prueba`
   - **Events**: Marca `INSERT`, `UPDATE`, `DELETE`
   - **Type**: `HTTP Request`
   - **Method**: `POST`
   - **URL**: `https://tu-app.vercel.app/api/webhook`
   - **Headers**:
     ```
     Authorization: Bearer tu_webhook_secret
     Content-Type: application/json
     ```

5. Haz clic en **Save**

##### 4. Actualizar Google Apps Script

Agrega esta función al final de tu script de Apps Script:

```javascript
// Función para ser llamada por el webhook
function handleWebhookUpdate() {
  syncFromSupabase();
}

// Crear un Web App que pueda recibir POST
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    Logger.log('Webhook recibido: ' + JSON.stringify(data));
    
    // Sincronizar inmediatamente
    handleWebhookUpdate();
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    Logger.log('Error en webhook: ' + error);
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

##### 5. Desplegar Web App

1. En Apps Script, haz clic en **Implementar → Nueva implementación**
2. Tipo: **Aplicación web**
3. Ejecutar como: **Yo**
4. Quién tiene acceso: **Cualquier usuario**
5. Copia la URL del Web App

##### 6. Configurar cadena de webhooks

Actualiza el webhook de Supabase para que también llame a tu Google Apps Script:

- URL: `https://script.google.com/macros/s/tu-id/exec`

---

### **Opción 3: Realtime con Supabase (Más Avanzado) ⚡**

Usa Supabase Realtime para escuchar cambios en tiempo real.

#### Solo para expertos:
Esta opción requiere un servidor Node.js corriendo 24/7 que escuche los cambios de Supabase y actualice Google Sheets inmediatamente.

---

## 🎯 Recomendación

Para tu caso, te recomiendo:

### **Para desarrollo/testing:**
- **Opción 1** con intervalo de **1 minuto**
- Configúralo con: `🔄 Supabase Sync → ⚙️ Configurar sync automático → 1`

### **Para producción:**
- **Opción 1** con intervalo de **5 minutos** (más estable)
- O **Opción 2** si tienes Supabase Pro

---

## 🔧 Cómo configurar ahora mismo

### Pasos rápidos:

1. **Actualiza el script de Google Apps Script** con el código actualizado de `google-apps-script-sync.js`

2. **Recarga tu Google Sheet**

3. **Ve al menú 🔄 Supabase Sync**

4. **Selecciona ⚙️ Configurar sync automático**

5. **Escribe `1`** para sincronizar cada minuto

6. **¡Listo!** Tus datos se actualizarán automáticamente

### Para desactivar:
- **🛑 Desactivar sync automático** en el menú

---

## ⏱️ Comparación de Opciones

| Opción | Retraso | Dificultad | Costo |
|--------|---------|------------|-------|
| Trigger 1 min | ~1 minuto | Muy fácil | Gratis |
| Trigger 5 min | ~5 minutos | Muy fácil | Gratis |
| Webhook | < 1 segundo | Media | Supabase Pro |
| Realtime | Instantáneo | Difícil | Servidor 24/7 |

---

## 📊 Límites de Google Apps Script

- **Triggers por día**: 20 triggers por script
- **Tiempo de ejecución**: 6 minutos por ejecución
- **Ejecuciones por día**: 
  - Cuenta gratis: ~90 minutos de ejecución total
  - Google Workspace: ~6 horas de ejecución total

Con sincronización cada minuto (1440 ejecuciones/día), estás bien dentro de los límites.

---

¿Necesitas ayuda para configurar alguna de estas opciones? 🤔
