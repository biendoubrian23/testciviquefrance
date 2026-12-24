import { NextRequest, NextResponse } from 'next/server';
import { getSubscriptionStats } from '@/lib/actions/subscriptions';
import { verifyAdminSession, unauthorizedResponse } from '@/lib/auth/verify-session';

export async function GET(request: NextRequest) {
  if (!(await verifyAdminSession(request))) return unauthorizedResponse();

  try {
    const stats = await getSubscriptionStats();
    return NextResponse.json({ stats });
  } catch (error) {
    console.error('Error fetching subscription stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subscription stats' },
      { status: 500 }
    );
  }
}
