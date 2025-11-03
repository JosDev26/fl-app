# Scripts de prueba para la API

# GET - Obtener todos los registros
Write-Host "=== GET ALL ===" -ForegroundColor Cyan
curl http://localhost:3000/api/prueba
Write-Host "`n"

# GET - Obtener un registro específico (cambia el ID)
Write-Host "=== GET ONE (ID=1) ===" -ForegroundColor Cyan
curl "http://localhost:3000/api/prueba?id=1"
Write-Host "`n"

# POST - Crear nuevo registro
Write-Host "=== POST CREATE ===" -ForegroundColor Green
curl -X POST http://localhost:3000/api/prueba `
  -H "Content-Type: application/json" `
  -d '{\"nombre\":\"Test Usuario\",\"edad\":28,\"prueba\":true}'
Write-Host "`n"

# PUT - Actualizar registro (cambia el ID)
Write-Host "=== PUT UPDATE (ID=1) ===" -ForegroundColor Yellow
curl -X PUT http://localhost:3000/api/prueba `
  -H "Content-Type: application/json" `
  -d '{\"id\":1,\"nombre\":\"Usuario Actualizado\",\"edad\":30,\"prueba\":false}'
Write-Host "`n"

# PATCH - Actualizar parcialmente (cambia el ID)
Write-Host "=== PATCH PARTIAL UPDATE (ID=1) ===" -ForegroundColor Magenta
curl -X PATCH http://localhost:3000/api/prueba `
  -H "Content-Type: application/json" `
  -d '{\"id\":1,\"edad\":35}'
Write-Host "`n"

# DELETE - Eliminar registro (cambia el ID)
Write-Host "=== DELETE (ID=1) ===" -ForegroundColor Red
Write-Host "ADVERTENCIA: Esto eliminará el registro. Descomenta la línea para ejecutar." -ForegroundColor Red
# curl -X DELETE "http://localhost:3000/api/prueba?id=1"
Write-Host "`n"

Write-Host "=== Pruebas completadas ===" -ForegroundColor Green
Write-Host "Visita http://localhost:3000 para ver la interfaz web y el API Tester" -ForegroundColor Cyan
