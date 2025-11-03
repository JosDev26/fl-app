'use client'

import { useEffect, useState } from 'react'
import { supabase, Prueba } from '@/lib/supabase'
import styles from './page.module.css'
import APITester from './components/APITester'

export default function Home() {
  const [datos, setDatos] = useState<Prueba[]>([])
  const [loading, setLoading] = useState(true)
  const [nombre, setNombre] = useState('')
  const [edad, setEdad] = useState('')
  const [prueba, setPrueba] = useState(false)
  const [mensaje, setMensaje] = useState('')

  // Cargar datos al iniciar
  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('prueba')
        .select('*')
        .order('id', { ascending: true })

      if (error) {
        console.error('Error de Supabase:', error)
        setMensaje(`Error: ${error.message || 'Error al cargar datos'}`)
        throw error
      }
      setDatos(data || [])
      setMensaje('')
    } catch (error: any) {
      console.error('Error cargando datos:', error)
      if (error.message) {
        setMensaje(`Error: ${error.message}`)
      } else {
        setMensaje('Error al cargar los datos. Verifica la configuración de Supabase.')
      }
    } finally {
      setLoading(false)
    }
  }

  const agregarDato = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!nombre.trim()) {
      setMensaje('El nombre es requerido')
      return
    }

    try {
      const { error } = await supabase
        .from('prueba')
        .insert([
          { 
            nombre: nombre.trim(), 
            edad: parseInt(edad) || 0, 
            prueba 
          }
        ])

      if (error) {
        console.error('Error de Supabase:', error)
        setMensaje(`Error: ${error.message || 'Error al agregar dato'}`)
        throw error
      }

      setMensaje('¡Dato agregado exitosamente!')
      setNombre('')
      setEdad('')
      setPrueba(false)
      cargarDatos()
      
      setTimeout(() => setMensaje(''), 3000)
    } catch (error: any) {
      console.error('Error agregando dato:', error)
      if (error.message) {
        setMensaje(`Error: ${error.message}`)
      } else {
        setMensaje('Error al agregar el dato')
      }
    }
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 style={{ marginBottom: '2rem', color: '#000' }}>Base de Datos FLDB - Tabla Prueba</h1>

        {/* Formulario para agregar datos */}
        <div style={{ 
          background: '#f5f5f5', 
          padding: '2rem', 
          borderRadius: '8px', 
          marginBottom: '2rem',
          width: '100%',
          maxWidth: '600px'
        }}>
          <h2 style={{ marginBottom: '1rem', color: '#000' }}>Agregar Nuevo Registro</h2>
          <form onSubmit={agregarDato} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label htmlFor="nombre" style={{ display: 'block', marginBottom: '0.5rem', color: '#000', fontWeight: '500' }}>
                Nombre:
              </label>
              <input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  fontSize: '1rem',
                  color: '#000',
                  background: '#fff'
                }}
                required
              />
            </div>
            
            <div>
              <label htmlFor="edad" style={{ display: 'block', marginBottom: '0.5rem', color: '#000', fontWeight: '500' }}>
                Edad:
              </label>
              <input
                id="edad"
                type="number"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  fontSize: '1rem',
                  color: '#000',
                  background: '#fff'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                id="prueba"
                type="checkbox"
                checked={prueba}
                onChange={(e) => setPrueba(e.target.checked)}
                style={{ width: '20px', height: '20px' }}
              />
              <label htmlFor="prueba" style={{ color: '#000', fontWeight: '500' }}>Prueba</label>
            </div>
            
            <button
              type="submit"
              style={{
                background: '#0070f3',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                border: 'none',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Agregar
            </button>
          </form>
          
          {mensaje && (
            <p style={{ 
              marginTop: '1rem', 
              padding: '0.5rem',
              background: mensaje.includes('Error') ? '#fee' : '#efe',
              borderRadius: '4px',
              color: mensaje.includes('Error') ? '#c00' : '#060'
            }}>
              {mensaje}
            </p>
          )}
        </div>

        {/* Tabla de datos */}
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <h2 style={{ marginBottom: '1rem', color: '#000' }}>Registros en la Base de Datos</h2>
          
          {loading ? (
            <p style={{ color: '#000' }}>Cargando datos...</p>
          ) : datos.length === 0 ? (
            <p style={{ color: '#000' }}>No hay datos en la tabla</p>
          ) : (
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: 'white',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <thead>
                <tr style={{ background: '#0070f3', color: 'white' }}>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Nombre</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Edad</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Prueba</th>
                </tr>
              </thead>
              <tbody>
                {datos.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '1rem', color: '#000' }}>{item.id}</td>
                    <td style={{ padding: '1rem', color: '#000' }}>{item.nombre}</td>
                    <td style={{ padding: '1rem', color: '#000' }}>{item.edad}</td>
                    <td style={{ padding: '1rem', color: '#000' }}>{item.prueba ? '✓' : '✗'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* API Tester Component */}
        <APITester />
      </main>
    </div>
  )
}
