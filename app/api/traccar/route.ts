import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { deviceId, command, action } = body;

    // VALIDASI SEDERHANA
    if (!deviceId || !command) {
      return NextResponse.json(
        { success: false, message: 'Missing deviceId or command' },
        { status: 400 }
      );
    }

    // SIMULASI API DELAY (TRACCAR SERVER)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (command === 'engineResume' || command === 'engineStop') {
      return NextResponse.json({
        success: true,
        message: `Command '${command}' successfully sent to device ${deviceId}`,
        timestamp: new Date().toISOString(),
        action: action
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid command type' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
