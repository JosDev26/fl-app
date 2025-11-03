// ==========================================
// SCRIPT DE GOOGLE APPS SCRIPT PARA SINCRONIZACIÓN
// ==========================================
// Copia este código en tu Google Sheet:
// Extensiones → Apps Script

// ⚙️ CONFIGURACIÓN - Cambia esta URL
const API_URL = 'http://localhost:3000/api/prueba'; // Para desarrollo
// const API_URL = 'https://tu-app.vercel.app/api/prueba'; // Para producción

// 📥 OBTENER DATOS DE SUPABASE Y MOSTRAR EN SHEETS
function syncFromSupabase() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hoja 1');
  
  try {
    Logger.log('Iniciando sincronización desde Supabase...');
    
    // Hacer petición GET a tu API
    const response = UrlFetchApp.fetch(API_URL, {
      method: 'get',
      muteHttpExceptions: true
    });
    
    const json = JSON.parse(response.getContentText());
    Logger.log('Respuesta recibida: ' + JSON.stringify(json));
    
    if (json.success && json.data) {
      // Configurar encabezados si no existen
      const headers = sheet.getRange(1, 1, 1, 4).getValues()[0];
      if (headers[0] !== 'ID') {
        sheet.getRange(1, 1, 1, 4).setValues([['ID', 'Nombre', 'Edad', 'Prueba']]);
        sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#0070f3').setFontColor('white');
      }
      
      // Limpiar datos existentes (excepto encabezados)
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        sheet.getRange(2, 1, lastRow - 1, 4).clearContent();
      }
      
      // Agregar nuevos datos
      const data = json.data.map(row => [
        row.id,
        row.nombre,
        row.edad,
        row.prueba ? 'Sí' : 'No'
      ]);
      
      if (data.length > 0) {
        sheet.getRange(2, 1, data.length, 4).setValues(data);
        Logger.log('Datos insertados: ' + data.length + ' registros');
      }
      
      // Agregar marca de tiempo
      sheet.getRange('F1').setValue('Última actualización:');
      sheet.getRange('G1').setValue(new Date());
      
      SpreadsheetApp.getUi().alert('✅ Sincronización exitosa: ' + data.length + ' registros actualizados');
    } else {
      throw new Error(json.error || 'Error desconocido');
    }
  } catch (error) {
    Logger.log('❌ Error en sincronización: ' + error);
    SpreadsheetApp.getUi().alert('❌ Error: ' + error);
  }
}

// 📤 ENVIAR DATOS NUEVOS DE SHEETS A SUPABASE
function syncToSupabase() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hoja 1');
  const lastRow = sheet.getLastRow();
  
  if (lastRow < 2) {
    SpreadsheetApp.getUi().alert('No hay datos para sincronizar');
    return;
  }
  
  const data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  let added = 0;
  
  data.forEach((row, index) => {
    const [id, nombre, edad, prueba] = row;
    
    // Solo sincronizar filas sin ID (nuevas)
    if (!id && nombre) {
      try {
        const payload = {
          nombre: nombre,
          edad: parseInt(edad) || 0,
          prueba: prueba === 'Sí' || prueba === true || prueba === 'TRUE'
        };
        
        Logger.log('Enviando: ' + JSON.stringify(payload));
        
        const options = {
          method: 'post',
          contentType: 'application/json',
          payload: JSON.stringify(payload),
          muteHttpExceptions: true
        };
        
        const response = UrlFetchApp.fetch(API_URL, options);
        const json = JSON.parse(response.getContentText());
        
        Logger.log('Respuesta: ' + JSON.stringify(json));
        
        if (json.success && json.data) {
          // Actualizar el ID en la hoja
          const rowIndex = index + 2;
          sheet.getRange(rowIndex, 1).setValue(json.data.id);
          added++;
        } else {
          throw new Error(json.error || 'Error al crear registro');
        }
      } catch (error) {
        Logger.log('❌ Error enviando fila ' + (index + 2) + ': ' + error);
        SpreadsheetApp.getUi().alert('❌ Error en fila ' + (index + 2) + ': ' + error);
      }
    }
  });
  
  SpreadsheetApp.getUi().alert('✅ Registros enviados: ' + added);
  
  // Actualizar desde Supabase después de enviar
  Utilities.sleep(1000);
  syncFromSupabase();
}

// ✏️ ACTUALIZAR REGISTROS EXISTENTES
function updateToSupabase() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.prompt(
    'Actualizar registro',
    '¿Qué fila deseas actualizar? (número de fila)',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (result.getSelectedButton() !== ui.Button.OK) return;
  
  const rowNumber = parseInt(result.getResponseText());
  if (!rowNumber || rowNumber < 2) {
    ui.alert('❌ Número de fila inválido');
    return;
  }
  
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hoja 1');
  const row = sheet.getRange(rowNumber, 1, 1, 4).getValues()[0];
  const [id, nombre, edad, prueba] = row;
  
  if (!id) {
    ui.alert('❌ Esta fila no tiene ID. Usa "Enviar a Supabase" para crear nuevos registros.');
    return;
  }
  
  try {
    const payload = {
      id: parseInt(id),
      nombre: nombre,
      edad: parseInt(edad) || 0,
      prueba: prueba === 'Sí' || prueba === true || prueba === 'TRUE'
    };
    
    Logger.log('Actualizando: ' + JSON.stringify(payload));
    
    const options = {
      method: 'put',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };
    
    const response = UrlFetchApp.fetch(API_URL, options);
    const json = JSON.parse(response.getContentText());
    
    if (json.success) {
      ui.alert('✅ Registro actualizado exitosamente');
      Utilities.sleep(500);
      syncFromSupabase();
    } else {
      throw new Error(json.error || 'Error al actualizar');
    }
  } catch (error) {
    Logger.log('❌ Error actualizando: ' + error);
    ui.alert('❌ Error: ' + error);
  }
}

// 🗑️ ELIMINAR REGISTROS
function deleteFromSupabase() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.prompt(
    'Eliminar registro',
    '¿Qué fila deseas eliminar? (número de fila)',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (result.getSelectedButton() !== ui.Button.OK) return;
  
  const rowNumber = parseInt(result.getResponseText());
  if (!rowNumber || rowNumber < 2) {
    ui.alert('❌ Número de fila inválido');
    return;
  }
  
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hoja 1');
  const id = sheet.getRange(rowNumber, 1).getValue();
  
  if (!id) {
    ui.alert('❌ Esta fila no tiene ID');
    return;
  }
  
  const confirmResult = ui.alert(
    'Confirmar eliminación',
    '¿Estás seguro de eliminar el registro con ID: ' + id + '?',
    ui.ButtonSet.YES_NO
  );
  
  if (confirmResult !== ui.Button.YES) return;
  
  try {
    Logger.log('Eliminando ID: ' + id);
    
    const options = {
      method: 'delete',
      muteHttpExceptions: true
    };
    
    const response = UrlFetchApp.fetch(API_URL + '?id=' + id, options);
    const json = JSON.parse(response.getContentText());
    
    if (json.success) {
      ui.alert('✅ Registro eliminado exitosamente');
      Utilities.sleep(500);
      syncFromSupabase();
    } else {
      throw new Error(json.error || 'Error al eliminar');
    }
  } catch (error) {
    Logger.log('❌ Error eliminando: ' + error);
    ui.alert('❌ Error: ' + error);
  }
}

// 🔄 SINCRONIZACIÓN COMPLETA (BIDIRECCIONAL)
function fullSync() {
  SpreadsheetApp.getUi().alert('Iniciando sincronización completa...');
  syncToSupabase();
  Utilities.sleep(1000);
  syncFromSupabase();
}

// 📋 CREAR MENÚ PERSONALIZADO
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('🔄 Supabase Sync')
    .addItem('📥 Actualizar desde Supabase', 'syncFromSupabase')
    .addItem('📤 Enviar nuevos a Supabase', 'syncToSupabase')
    .addSeparator()
    .addItem('✏️ Actualizar registro', 'updateToSupabase')
    .addItem('🗑️ Eliminar registro', 'deleteFromSupabase')
    .addSeparator()
    .addItem('🔄 Sincronización completa', 'fullSync')
    .addSeparator()
    .addItem('⚙️ Configurar sincronización automática', 'setupAutomaticSync')
    .addToUi();
}

// ⏰ CONFIGURAR TRIGGERS AUTOMÁTICOS
function setupAutomaticSync() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.alert(
    'Sincronización Automática',
    '¿Deseas activar la sincronización automática cada 5 minutos?',
    ui.ButtonSet.YES_NO
  );
  
  if (result !== ui.Button.YES) return;
  
  try {
    // Eliminar triggers existentes
    const triggers = ScriptApp.getProjectTriggers();
    triggers.forEach(trigger => {
      if (trigger.getHandlerFunction() === 'syncFromSupabase') {
        ScriptApp.deleteTrigger(trigger);
      }
    });
    
    // Crear nuevo trigger cada 5 minutos
    ScriptApp.newTrigger('syncFromSupabase')
      .timeBased()
      .everyMinutes(5)
      .create();
    
    ui.alert('✅ Sincronización automática activada. Se ejecutará cada 5 minutos.');
  } catch (error) {
    ui.alert('❌ Error al configurar sincronización: ' + error);
  }
}

// 🧪 FUNCIÓN DE PRUEBA
function testAPI() {
  Logger.log('Probando conexión a: ' + API_URL);
  
  try {
    const response = UrlFetchApp.fetch(API_URL, {
      method: 'get',
      muteHttpExceptions: true
    });
    
    const statusCode = response.getResponseCode();
    const content = response.getContentText();
    
    Logger.log('Status Code: ' + statusCode);
    Logger.log('Response: ' + content);
    
    if (statusCode === 200) {
      Logger.log('✅ API funcionando correctamente');
      SpreadsheetApp.getUi().alert('✅ Conexión exitosa con la API');
    } else {
      Logger.log('❌ Error en la API');
      SpreadsheetApp.getUi().alert('❌ Error: Status ' + statusCode);
    }
  } catch (error) {
    Logger.log('❌ Error: ' + error);
    SpreadsheetApp.getUi().alert('❌ Error: ' + error);
  }
}
