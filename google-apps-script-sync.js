// ==========================================
// SCRIPT DE GOOGLE APPS SCRIPT PARA SINCRONIZACIÓN
// ==========================================
// Copia este código en tu Google Sheet:
// Extensiones → Apps Script

// ⚙️ CONFIGURACIÓN - Cambia estas variables
const API_URL = 'https://tu-app.vercel.app/api/prueba'; // ⚠️ CAMBIA ESTO por tu URL de Vercel
const SHEET_NAME = 'Prueba'; // Nombre de la hoja dentro del archivo de Google Sheets

// Función para obtener la hoja activa
function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  // Si no existe la hoja, la crea
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    // Agregar encabezados
    sheet.getRange(1, 1, 1, 4).setValues([['ID', 'Nombre', 'Edad', 'Prueba']]);
    sheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#0070f3').setFontColor('white');
    sheet.setFrozenRows(1);
    Logger.log('✅ Hoja "' + SHEET_NAME + '" creada con encabezados');
  }
  
  return sheet;
}

// 📥 OBTENER DATOS DE SUPABASE Y MOSTRAR EN SHEETS
function syncFromSupabase() {
  const sheet = getSheet();
  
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
      
      SpreadsheetApp.getUi().alert('✅ Sincronización exitosa!\n\n' + data.length + ' registros actualizados en la hoja "' + SHEET_NAME + '"');
    } else {
      throw new Error(json.error || 'Respuesta inválida de la API');
    }
  } catch (error) {
    Logger.log('❌ Error en sincronización: ' + error);
    SpreadsheetApp.getUi().alert('❌ Error: ' + error);
  }
}

// 📤 ENVIAR DATOS NUEVOS DE SHEETS A SUPABASE
function syncToSupabase() {
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  
  if (lastRow < 2) {
    Logger.log('⚠️ No hay datos para sincronizar en la hoja "' + SHEET_NAME + '"');
    SpreadsheetApp.getUi().alert('⚠️ No hay datos para sincronizar\n\nAgrega datos en la hoja "' + SHEET_NAME + '" primero.');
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
  
  if (added > 0) {
    SpreadsheetApp.getUi().alert('✅ Éxito!\n\n' + added + ' registros nuevos creados en Supabase');
    // Actualizar desde Supabase después de enviar
    Utilities.sleep(1000);
    syncFromSupabase();
  } else {
    SpreadsheetApp.getUi().alert('⚠️ No se encontraron registros nuevos para enviar\n\n(Solo se envían filas sin ID)');
  }
}

// ✏️ ACTUALIZAR REGISTROS EXISTENTES
function updateToSupabase() {
  const ui = SpreadsheetApp.getUi();
  const sheet = getSheet();
  const activeRange = sheet.getActiveRange();
  const rowNumber = activeRange.getRow();
  
  if (rowNumber < 2) {
    ui.alert('⚠️ Selecciona una celda en la fila que deseas actualizar\n\n(No uses la fila de encabezados)');
    return;
  }
  const row = sheet.getRange(rowNumber, 1, 1, 4).getValues()[0];
  const [id, nombre, edad, prueba] = row;
  
  if (!id) {
    ui.alert('⚠️ Esta fila no tiene ID\n\nUsa "📤 Enviar nuevos a Supabase" para crear nuevos registros.');
    return;
  }
  
  Logger.log('Actualizando fila ' + rowNumber + ' con ID: ' + id);
  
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
      Logger.log('✅ Registro actualizado: ID ' + id);
      ui.alert('✅ Registro actualizado correctamente!\n\nID: ' + id);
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
  const sheet = getSheet();
  const activeRange = sheet.getActiveRange();
  const rowNumber = activeRange.getRow();
  
  if (rowNumber < 2) {
    ui.alert('⚠️ Selecciona una celda en la fila que deseas eliminar\n\n(No uses la fila de encabezados)');
    return;
  }
  const [id, nombre] = sheet.getRange(rowNumber, 1, 1, 2).getValues()[0];
  
  if (!id) {
    ui.alert('⚠️ Esta fila no tiene ID\n\nSolo puedes eliminar registros que existen en Supabase.');
    return;
  }
  
  const confirmResult = ui.alert(
    '⚠️ Confirmar eliminación',
    '¿Estás seguro de eliminar este registro?\n\nID: ' + id + '\nNombre: ' + nombre,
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
      Logger.log('✅ Registro eliminado: ID ' + id);
      sheet.deleteRow(rowNumber);
      ui.alert('✅ Registro eliminado correctamente!\n\nID: ' + id);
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
    .addItem('� SOLICITAR PERMISOS (Ejecuta primero)', 'solicitarPermisos')
    .addSeparator()
    .addItem('�📥 Actualizar desde Supabase', 'syncFromSupabase')
    .addItem('📤 Enviar nuevos a Supabase', 'syncToSupabase')
    .addSeparator()
    .addItem('✏️ Actualizar fila seleccionada', 'updateToSupabase')
    .addItem('🗑️ Eliminar fila seleccionada', 'deleteFromSupabase')
    .addSeparator()
    .addItem('🔄 Sincronización completa', 'fullSync')
    .addItem('⚙️ Configurar sync automático', 'setupAutomaticSync')
    .addItem('🛑 Desactivar sync automático', 'disableAutomaticSync')
    .addSeparator()
    .addItem('🔥 Activar sync al editar', 'enableEditSync')
    .addItem('⏸️ Desactivar sync al editar', 'disableEditSync')
    .addItem('🧪 Probar conexión', 'testConnection')
    .addToUi();
}

// ⚡ SINCRONIZACIÓN AUTOMÁTICA AL EDITAR
function onEdit(e) {
  // Verificar si el sync automático al editar está habilitado
  const props = PropertiesService.getScriptProperties();
  const editSyncEnabled = props.getProperty('EDIT_SYNC_ENABLED');
  
  if (editSyncEnabled !== 'true') {
    return; // No hacer nada si no está habilitado
  }
  
  const sheet = e.source.getActiveSheet();
  
  // Verificar que sea la hoja correcta
  if (sheet.getName() !== SHEET_NAME) {
    return;
  }
  
  const range = e.range;
  const row = range.getRow();
  
  // Ignorar si se edita la fila de encabezados
  if (row === 1) {
    return;
  }
  
  // Esperar un poco para asegurar que la celda se haya actualizado
  Utilities.sleep(100);
  
  // Obtener los datos de la fila editada
  const rowData = sheet.getRange(row, 1, 1, 4).getValues()[0];
  const [id, nombre, edad, prueba] = rowData;
  
  Logger.log('onEdit disparado - Fila: ' + row + ', ID: ' + id + ', Nombre: ' + nombre);
  
  // Si tiene ID, actualizar el registro existente
  if (id && nombre) {
    try {
      const payload = {
        id: parseInt(id),
        nombre: nombre.toString().trim(),
        edad: parseInt(edad) || 0,
        prueba: prueba === 'Sí' || prueba === 'SI' || prueba === true || prueba === 'TRUE'
      };
      
      Logger.log('Enviando actualización a Supabase: ' + JSON.stringify(payload));
      
      const options = {
        method: 'put',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      };
      
      const response = UrlFetchApp.fetch(API_URL, options);
      const responseText = response.getContentText();
      Logger.log('Respuesta de Supabase: ' + responseText);
      
      const json = JSON.parse(responseText);
      
      if (json.success) {
        Logger.log('✅ Fila ' + row + ' actualizada automáticamente en Supabase - ID: ' + id);
        // Agregar marca de tiempo de última sincronización
        sheet.getRange('F1').setValue('Última actualización:');
        sheet.getRange('G1').setValue(new Date());
        
        // Mostrar confirmación breve
        SpreadsheetApp.getActiveSpreadsheet().toast(
          '✅ Cambios sincronizados con Supabase',
          'Sync Instantáneo',
          2
        );
      } else {
        Logger.log('⚠️ Error actualizando fila ' + row + ': ' + json.error);
        SpreadsheetApp.getActiveSpreadsheet().toast(
          '❌ Error: ' + json.error,
          'Error de Sync',
          3
        );
      }
    } catch (error) {
      Logger.log('❌ Error en onEdit (actualizar): ' + error);
      SpreadsheetApp.getActiveSpreadsheet().toast(
        '❌ Error al sincronizar: ' + error,
        'Error',
        3
      );
    }
  } else if (!id && nombre) {
    // Si no tiene ID pero tiene nombre, crear nuevo registro
    try {
      const payload = {
        nombre: nombre.toString().trim(),
        edad: parseInt(edad) || 0,
        prueba: prueba === 'Sí' || prueba === 'SI' || prueba === true || prueba === 'TRUE'
      };
      
      Logger.log('Creando nuevo registro en Supabase: ' + JSON.stringify(payload));
      
      const options = {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      };
      
      const response = UrlFetchApp.fetch(API_URL, options);
      const responseText = response.getContentText();
      Logger.log('Respuesta de Supabase: ' + responseText);
      
      const json = JSON.parse(responseText);
      
      if (json.success && json.data) {
        // Actualizar el ID en la hoja
        sheet.getRange(row, 1).setValue(json.data.id);
        Logger.log('✅ Nuevo registro creado automáticamente con ID: ' + json.data.id);
        sheet.getRange('F1').setValue('Última actualización:');
        sheet.getRange('G1').setValue(new Date());
        
        // Mostrar confirmación
        SpreadsheetApp.getActiveSpreadsheet().toast(
          '✅ Nuevo registro creado con ID: ' + json.data.id,
          'Sync Instantáneo',
          2
        );
      } else {
        Logger.log('⚠️ Error creando registro: ' + (json.error || 'Error desconocido'));
        SpreadsheetApp.getActiveSpreadsheet().toast(
          '❌ Error: ' + (json.error || 'Error desconocido'),
          'Error de Sync',
          3
        );
      }
    } catch (error) {
      Logger.log('❌ Error en onEdit (crear): ' + error);
      SpreadsheetApp.getActiveSpreadsheet().toast(
        '❌ Error al crear registro: ' + error,
        'Error',
        3
      );
    }
  }
}

// 🔥 ACTIVAR SINCRONIZACIÓN AL EDITAR
function enableEditSync() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.alert(
    '🔥 Activar Sync al Editar',
    '¿Activar sincronización automática al editar celdas?\n\n' +
    'Cuando edites una celda, los cambios se enviarán\n' +
    'INMEDIATAMENTE a Supabase.\n\n' +
    'Hoja: "' + SHEET_NAME + '"',
    ui.ButtonSet.YES_NO
  );
  
  if (result !== ui.Button.YES) return;
  
  try {
    const props = PropertiesService.getScriptProperties();
    props.setProperty('EDIT_SYNC_ENABLED', 'true');
    
    Logger.log('✅ Sincronización al editar activada');
    ui.alert('✅ Sincronización al editar activada!\n\n' +
            'Ahora cuando edites una celda en "' + SHEET_NAME + '",\n' +
            'los cambios se sincronizarán automáticamente con Supabase.\n\n' +
            '⚡ Los cambios son INSTANTÁNEOS');
  } catch (error) {
    Logger.log('❌ Error: ' + error);
    ui.alert('❌ Error:\n\n' + error);
  }
}

// ⏸️ DESACTIVAR SINCRONIZACIÓN AL EDITAR
function disableEditSync() {
  const ui = SpreadsheetApp.getUi();
  
  try {
    const props = PropertiesService.getScriptProperties();
    props.deleteProperty('EDIT_SYNC_ENABLED');
    
    Logger.log('✅ Sincronización al editar desactivada');
    ui.alert('✅ Sincronización al editar desactivada\n\n' +
            'Los cambios en las celdas ya NO se sincronizarán\n' +
            'automáticamente. Usa el menú para sincronizar manualmente.');
  } catch (error) {
    Logger.log('❌ Error: ' + error);
    ui.alert('❌ Error:\n\n' + error);
  }
}

// 🛑 DESACTIVAR SINCRONIZACIÓN AUTOMÁTICA
function disableAutomaticSync() {
  const ui = SpreadsheetApp.getUi();
  
  try {
    const triggers = ScriptApp.getProjectTriggers();
    let removed = 0;
    
    triggers.forEach(trigger => {
      if (trigger.getHandlerFunction() === 'syncFromSupabase') {
        ScriptApp.deleteTrigger(trigger);
        removed++;
      }
    });
    
    if (removed > 0) {
      Logger.log('✅ Sincronización automática desactivada');
      ui.alert('✅ Sincronización automática desactivada\n\n' +
              'Se eliminaron ' + removed + ' trigger(s).');
    } else {
      ui.alert('ℹ️ No hay sincronización automática activa');
    }
  } catch (error) {
    Logger.log('❌ Error: ' + error);
    ui.alert('❌ Error:\n\n' + error);
  }
}

// 🔐 SOLICITAR PERMISOS (EJECUTA ESTA FUNCIÓN PRIMERO)
function solicitarPermisos() {
  const ui = SpreadsheetApp.getUi();
  
  try {
    // Forzar solicitud de permisos haciendo una petición simple
    ui.alert('🔐 Solicitando permisos...\n\nEsta función activará la solicitud de autorización.\n\nHaz clic en OK para continuar.');
    
    // Intentar hacer una petición HTTP (esto dispara la solicitud de permisos)
    const testUrl = 'https://www.google.com';
    UrlFetchApp.fetch(testUrl, {
      method: 'get',
      muteHttpExceptions: true
    });
    
    ui.alert('✅ Permisos concedidos correctamente!\n\nAhora puedes usar todas las funciones de sincronización.');
    Logger.log('✅ Permisos concedidos');
  } catch (error) {
    ui.alert('⚠️ Se requiere autorización\n\n' + 
            'Error: ' + error + '\n\n' +
            'Por favor:\n' +
            '1. Autoriza los permisos cuando se soliciten\n' +
            '2. Ejecuta esta función nuevamente después de autorizar');
    Logger.log('❌ Error solicitando permisos: ' + error);
  }
}

// 🧪 PROBAR CONEXIÓN CON LA API
function testConnection() {
  const ui = SpreadsheetApp.getUi();
  try {
    Logger.log('Probando conexión a: ' + API_URL);
    ui.alert('⏳ Probando conexión...\n\nURL: ' + API_URL);
    
    const response = UrlFetchApp.fetch(API_URL, {
      method: 'get',
      muteHttpExceptions: true
    });
    
    const statusCode = response.getResponseCode();
    const content = response.getContentText();
    Logger.log('Status Code: ' + statusCode);
    Logger.log('Response: ' + content);
    
    if (statusCode === 200) {
      const json = JSON.parse(content);
      if (json.success) {
        const recordCount = json.data ? json.data.length : 0;
        Logger.log('✅ Conexión exitosa. Registros: ' + recordCount);
        ui.alert('✅ Conexión exitosa!\n\n' + 
                'URL: ' + API_URL + '\n' +
                'Registros encontrados: ' + recordCount + '\n' +
                'Hoja configurada: "' + SHEET_NAME + '"');
      } else {
        throw new Error(json.error || 'Respuesta inválida');
      }
    } else {
      throw new Error('Status Code: ' + statusCode + '\n\n' + content);
    }
  } catch (error) {
    Logger.log('❌ Error de conexión: ' + error);
    ui.alert('❌ Error de conexión\n\n' + 
            error + '\n\n' +
            'Verifica:\n' +
            '1. URL correcta en API_URL\n' +
            '2. App desplegada en Vercel\n' +
            '3. Variables de entorno configuradas');
  }
}

// ⏰ CONFIGURAR TRIGGERS AUTOMÁTICOS
function setupAutomaticSync() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.prompt(
    '⚙️ Configurar Sincronización Automática',
    '¿Cada cuántos minutos quieres sincronizar?\n\n' +
    'Opciones: 1, 5, 10, 15, 30\n' +
    'Hoja: "' + SHEET_NAME + '"',
    ui.ButtonSet.OK_CANCEL
  );
  
  if (result.getSelectedButton() !== ui.Button.OK) return;
  
  const minutes = parseInt(result.getResponseText());
  const validOptions = [1, 5, 10, 15, 30];
  
  if (!validOptions.includes(minutes)) {
    ui.alert('⚠️ Opción inválida\n\nElige: 1, 5, 10, 15 o 30 minutos');
    return;
  }
  
  try {
    // Eliminar triggers existentes
    const triggers = ScriptApp.getProjectTriggers();
    triggers.forEach(trigger => {
      if (trigger.getHandlerFunction() === 'syncFromSupabase') {
        ScriptApp.deleteTrigger(trigger);
      }
    });
    
    // Crear nuevo trigger
    ScriptApp.newTrigger('syncFromSupabase')
      .timeBased()
      .everyMinutes(minutes)
      .create();
    
    Logger.log('✅ Sincronización automática activada cada ' + minutes + ' minutos');
    ui.alert('✅ Sincronización automática activada!\n\n' +
            'Intervalo: Cada ' + minutes + ' minuto(s)\n' +
            'Hoja: "' + SHEET_NAME + '"\n\n' +
            'Los datos se actualizarán automáticamente.');
  } catch (error) {
    Logger.log('❌ Error al configurar sincronización: ' + error);
    ui.alert('❌ Error al configurar sincronización:\n\n' + error);
  }
}
