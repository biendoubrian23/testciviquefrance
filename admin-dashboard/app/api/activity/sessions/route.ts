import { NextRequest, NextResponse } from 'next/server';
import { getRecentSessions, PeriodType } from '@/lib/actions/activity';
import { verifyAdminSession, unauthorizedResponse } from '@/lib/auth/verify-session';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  if (!(await verifyAdminSession(request))) return unauthorizedResponse();

  const searchParams = request.nextUrl.searchParams;
  const period = (searchParams.get('period') || '15min') as PeriodType;

  try {
    const data = await getRecentSessions(period);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erreur API sessions:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
