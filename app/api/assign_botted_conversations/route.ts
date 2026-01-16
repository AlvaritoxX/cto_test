import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('Assigning botted conversations...');

    return NextResponse.json({
      success: true,
      message: 'Conversaciones asignadas al bot',
      assigned_count: 0,
    });
  } catch (error) {
    console.error('Error assigning botted conversations:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
