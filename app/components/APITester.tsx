'use client'

import { useState } from 'react'

export default function APITester() {
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [testId, setTestId] = useState('')
  const [testNombre, setTestNombre] = useState('')
  const [testEdad, setTestEdad] = useState('')
  const [testPrueba, setTestPrueba] = useState(false)

  const testAPI = async (method: string, endpoint: string, body?: any) => {
    setLoading(true)
    try {
      const options: RequestInit = {
        method,
        headers: { 'Content-Type': 'application/json' }
      }
      
      if (body) {
        options.body = JSON.stringify(body)
      }

      const res = await fetch(endpoint, options)
      const data = await res.json()
      setResponse({ status: res.status, data })
    } catch (error: any) {
      setResponse({ error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      background: '#1a1a1a',
      color: '#fff',
      padding: '2rem',
      borderRadius: '8px',
      marginTop: '2rem',
      width: '100%',
      maxWidth: '800px'
    }}>
      <h2 style={{ marginBottom: '1rem' }}>🧪 API Tester - CRUD Operations</h2>
      
      {/* Test Inputs */}
      <div style={{ 
        display: 'grid', 
        gap: '1rem', 
        marginBottom: '1rem',
        background: '#2a2a2a',
        padding: '1rem',
        borderRadius: '4px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <input
            placeholder="ID (para GET/UPDATE/DELETE)"
            value={testId}
            onChange={(e) => setTestId(e.target.value)}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #444',
              background: '#333',
              color: '#fff'
            }}
          />
          <input
            placeholder="Nombre"
            value={testNombre}
            onChange={(e) => setTestNombre(e.target.value)}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #444',
              background: '#333',
              color: '#fff'
            }}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <input
            type="number"
            placeholder="Edad"
            value={testEdad}
            onChange={(e) => setTestEdad(e.target.value)}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #444',
              background: '#333',
              color: '#fff'
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              checked={testPrueba}
              onChange={(e) => setTestPrueba(e.target.checked)}
            />
            <label>Prueba</label>
          </div>
        </div>
      </div>

      {/* Test Buttons */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '0.5rem',
        marginBottom: '1rem'
      }}>
        <button
          onClick={() => testAPI('GET', '/api/prueba')}
          style={{
            background: '#0070f3',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          📥 GET All
        </button>
        
        <button
          onClick={() => testAPI('GET', `/api/prueba?id=${testId}`)}
          disabled={!testId}
          style={{
            background: testId ? '#0070f3' : '#555',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: testId ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          🔍 GET One
        </button>
        
        <button
          onClick={() => testAPI('POST', '/api/prueba', {
            nombre: testNombre,
            edad: parseInt(testEdad) || 0,
            prueba: testPrueba
          })}
          disabled={!testNombre}
          style={{
            background: testNombre ? '#10b981' : '#555',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: testNombre ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          ➕ POST Create
        </button>
        
        <button
          onClick={() => testAPI('PUT', '/api/prueba', {
            id: parseInt(testId),
            nombre: testNombre,
            edad: parseInt(testEdad) || 0,
            prueba: testPrueba
          })}
          disabled={!testId || !testNombre}
          style={{
            background: (testId && testNombre) ? '#f59e0b' : '#555',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: (testId && testNombre) ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          ✏️ PUT Update
        </button>
        
        <button
          onClick={() => testAPI('PATCH', '/api/prueba', {
            id: parseInt(testId),
            ...(testNombre && { nombre: testNombre }),
            ...(testEdad && { edad: parseInt(testEdad) }),
            prueba: testPrueba
          })}
          disabled={!testId}
          style={{
            background: testId ? '#8b5cf6' : '#555',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: testId ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          🔧 PATCH
        </button>
        
        <button
          onClick={() => {
            if (confirm(`¿Eliminar registro ${testId}?`)) {
              testAPI('DELETE', `/api/prueba?id=${testId}`)
            }
          }}
          disabled={!testId}
          style={{
            background: testId ? '#ef4444' : '#555',
            color: 'white',
            padding: '0.75rem',
            borderRadius: '4px',
            border: 'none',
            cursor: testId ? 'pointer' : 'not-allowed',
            fontWeight: 'bold'
          }}
        >
          🗑️ DELETE
        </button>
      </div>

      {/* Response Display */}
      {loading && (
        <p style={{ color: '#0070f3' }}>⏳ Cargando...</p>
      )}
      
      {response && !loading && (
        <div style={{
          background: '#2a2a2a',
          padding: '1rem',
          borderRadius: '4px',
          border: '1px solid #444'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '0.5rem',
            borderBottom: '1px solid #444',
            paddingBottom: '0.5rem'
          }}>
            <strong>Response:</strong>
            {response.status && (
              <span style={{
                background: response.status === 200 || response.status === 201 ? '#10b981' : '#ef4444',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.875rem'
              }}>
                Status: {response.status}
              </span>
            )}
          </div>
          <pre style={{
            background: '#1a1a1a',
            padding: '1rem',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '0.875rem'
          }}>
            {JSON.stringify(response.data || response, null, 2)}
          </pre>
        </div>
      )}

      <div style={{
        marginTop: '1rem',
        padding: '1rem',
        background: '#2a2a2a',
        borderRadius: '4px',
        fontSize: '0.875rem',
        color: '#999'
      }}>
        <strong style={{ color: '#fff' }}>💡 Instrucciones:</strong>
        <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
          <li>GET All: Obtiene todos los registros</li>
          <li>GET One: Necesita ID para obtener un registro específico</li>
          <li>POST: Crea nuevo registro (necesita Nombre)</li>
          <li>PUT: Actualiza registro completo (necesita ID y Nombre)</li>
          <li>PATCH: Actualiza campos específicos (necesita ID)</li>
          <li>DELETE: Elimina registro (necesita ID)</li>
        </ul>
      </div>
    </div>
  )
}
