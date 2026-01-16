import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { online, offline_reason } = body;

    console.log('Setting user online status:', { online, offline_reason });

    return NextResponse.json({
      success: true,
      online,
      offline_reason,
      message: online ? 'Usuario conectado' : 'Usuario desconectado',
    });
  } catch (error) {
    console.error('Error setting user online status:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
