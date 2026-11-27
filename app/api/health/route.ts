import { connection, NextResponse } from 'next/server';

export async function GET() {
  await connection();
  return NextResponse.json({
    ok: true,
    framework: 'nextjs-server',
    mode: 'SERVER',
    timestamp: new Date().toISOString(),
    runtimeGreeting: process.env.API_GREETING ?? 'default-greeting (set API_GREETING in Runtime Secrets)',
    publicLabel: process.env.NEXT_PUBLIC_APP_LABEL ?? 'not-set'
  });
}
