import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET - Obtener todos los registros o uno específico
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Obtener un registro específico por ID
      const { data, error } = await supabase
        .from('prueba')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      return NextResponse.json({ 
        success: true, 
        data 
      });
    } else {
      // Obtener todos los registros
      const { data, error } = await supabase
        .from('prueba')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;

      return NextResponse.json({ 
        success: true, 
        data,
        count: data?.length || 0
      });
    }
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error al obtener los datos'
      },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo registro
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, edad, prueba } = body;

    // Validar que nombre sea requerido
    if (!nombre || nombre.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'El campo nombre es requerido'
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('prueba')
      .insert([{ 
        nombre: nombre.trim(), 
        edad: parseInt(edad) || 0, 
        prueba: prueba === true || prueba === 'true' || prueba === 'Sí'
      }])
      .select();

    if (error) throw error;

    return NextResponse.json({ 
      success: true, 
      data: data[0],
      message: 'Registro creado exitosamente'
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error al crear el registro'
      },
      { status: 500 }
    );
  }
}

// PUT - Actualizar registro existente
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, nombre, edad, prueba } = body;

    // Validar que ID sea requerido
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'El ID es requerido para actualizar'
        },
        { status: 400 }
      );
    }

    // Validar que nombre sea requerido
    if (!nombre || nombre.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'El campo nombre es requerido'
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('prueba')
      .update({ 
        nombre: nombre.trim(), 
        edad: parseInt(edad) || 0, 
        prueba: prueba === true || prueba === 'true' || prueba === 'Sí'
      })
      .eq('id', id)
      .select();

    if (error) throw error;

    if (!data || data.length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Registro no encontrado'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: data[0],
      message: 'Registro actualizado exitosamente'
    });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error al actualizar el registro'
      },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar registro
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Validar que ID sea requerido
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'El ID es requerido para eliminar'
        },
        { status: 400 }
      );
    }

    // Primero verificar si el registro existe
    const { data: existing } = await supabase
      .from('prueba')
      .select('*')
      .eq('id', id)
      .single();

    if (!existing) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Registro no encontrado'
        },
        { status: 404 }
      );
    }

    const { error } = await supabase
      .from('prueba')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ 
      success: true, 
      message: 'Registro eliminado exitosamente',
      deletedId: id
    });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error al eliminar el registro'
      },
      { status: 500 }
    );
  }
}

// PATCH - Actualización parcial (alternativa a PUT)
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    // Validar que ID sea requerido
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'El ID es requerido para actualizar'
        },
        { status: 400 }
      );
    }

    // Preparar solo los campos que se van a actualizar
    const updateData: any = {};
    if (updates.nombre !== undefined) updateData.nombre = updates.nombre.trim();
    if (updates.edad !== undefined) updateData.edad = parseInt(updates.edad) || 0;
    if (updates.prueba !== undefined) updateData.prueba = updates.prueba === true || updates.prueba === 'true' || updates.prueba === 'Sí';

    const { data, error } = await supabase
      .from('prueba')
      .update(updateData)
      .eq('id', id)
      .select();

    if (error) throw error;

    if (!data || data.length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Registro no encontrado'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: data[0],
      message: 'Registro actualizado exitosamente'
    });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error al actualizar el registro'
      },
      { status: 500 }
    );
  }
}
