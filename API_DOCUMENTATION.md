# API de Supabase - Tabla Prueba

## 📍 Endpoint Base
- **Desarrollo**: `http://localhost:3000/api/prueba`
- **Producción**: `https://tu-dominio.vercel.app/api/prueba`

## 🔧 Operaciones CRUD

### 1. GET - Obtener Registros

#### Obtener todos los registros
```bash
GET /api/prueba
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Pedro",
      "edad": 25,
      "prueba": true
    },
    {
      "id": 2,
      "nombre": "María",
      "edad": 30,
      "prueba": false
    }
  ],
  "count": 2
}
```

#### Obtener un registro específico
```bash
GET /api/prueba?id=1
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Pedro",
    "edad": 25,
    "prueba": true
  }
}
```

---

### 2. POST - Crear Nuevo Registro

```bash
POST /api/prueba
Content-Type: application/json

{
  "nombre": "Juan",
  "edad": 28,
  "prueba": true
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "nombre": "Juan",
    "edad": 28,
    "prueba": true
  },
  "message": "Registro creado exitosamente"
}
```

---

### 3. PUT - Actualizar Registro Completo

```bash
PUT /api/prueba
Content-Type: application/json

{
  "id": 3,
  "nombre": "Juan Carlos",
  "edad": 29,
  "prueba": false
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "nombre": "Juan Carlos",
    "edad": 29,
    "prueba": false
  },
  "message": "Registro actualizado exitosamente"
}
```

---

### 4. PATCH - Actualizar Parcialmente

```bash
PATCH /api/prueba
Content-Type: application/json

{
  "id": 3,
  "edad": 30
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "nombre": "Juan Carlos",
    "edad": 30,
    "prueba": false
  },
  "message": "Registro actualizado exitosamente"
}
```

---

### 5. DELETE - Eliminar Registro

```bash
DELETE /api/prueba?id=3
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Registro eliminado exitosamente",
  "deletedId": "3"
}
```

---

## ❌ Respuestas de Error

```json
{
  "success": false,
  "error": "Mensaje de error descriptivo"
}
```

---

## 🧪 Probar la API

### Con cURL:

```bash
# Obtener todos
curl http://localhost:3000/api/prueba

# Obtener uno
curl http://localhost:3000/api/prueba?id=1

# Crear
curl -X POST http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","edad":25,"prueba":true}'

# Actualizar
curl -X PUT http://localhost:3000/api/prueba \
  -H "Content-Type: application/json" \
  -d '{"id":1,"nombre":"Test Updated","edad":26,"prueba":false}'

# Eliminar
curl -X DELETE http://localhost:3000/api/prueba?id=1
```

### Con JavaScript/Fetch:

```javascript
// Obtener todos
const getData = async () => {
  const response = await fetch('/api/prueba');
  const result = await response.json();
  console.log(result.data);
};

// Crear
const createData = async () => {
  const response = await fetch('/api/prueba', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: 'Nuevo',
      edad: 25,
      prueba: true
    })
  });
  const result = await response.json();
  console.log(result);
};

// Actualizar
const updateData = async (id) => {
  const response = await fetch('/api/prueba', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: id,
      nombre: 'Actualizado',
      edad: 30,
      prueba: false
    })
  });
  const result = await response.json();
  console.log(result);
};

// Eliminar
const deleteData = async (id) => {
  const response = await fetch(`/api/prueba?id=${id}`, {
    method: 'DELETE'
  });
  const result = await response.json();
  console.log(result);
};
```

---

## 📊 Para Google Apps Script

Ver archivo: `google-apps-script-sync.js`
