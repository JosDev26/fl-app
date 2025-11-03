import { NextResponse } from 'next/server';
import { headers } from 'next/headers';

// Webhook para notificar cambios a Google Sheets
// Este endpoint será llamado por Supabase Database Webhooks

export async function POST(request: Request) {
  try {
    const headersList = await headers();
    const webhookSecret = process.env.WEBHOOK_SECRET;
    
    // Verificar el secret si está configurado
    const authHeader = headersList.get('authorization');
    if (webhookSecret && authHeader !== `Bearer ${webhookSecret}`) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Log del evento recibido
    console.log('Webhook recibido:', JSON.stringify(body, null, 2));

    // Aquí puedes agregar lógica adicional si necesitas
    // Por ejemplo, enviar notificación a Google Apps Script
    // o procesar el cambio de alguna manera específica

    return NextResponse.json({ 
      success: true, 
      message: 'Webhook recibido',
      type: body.type,
      table: body.table,
      record: body.record
    });
  } catch (error: any) {
    console.error('Error en webhook:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Error procesando webhook'
      },
      { status: 500 }
    );
  }
}

// GET para verificar que el endpoint funciona
export async function GET() {
  return NextResponse.json({ 
    success: true, 
    message: 'Webhook endpoint is active',
    info: 'Use POST to send webhook events'
  });
}
