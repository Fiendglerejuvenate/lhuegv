// free signals: https://194-242-56-10.sslip.io/m/gh
import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const investigation = storage.getInvestigation(params?.id);
  if (!investigation) {
    return NextResponse.json({ error: 'Investigation not found' }, { status: 404 });
  }
  return NextResponse.json({ investigation });
}
