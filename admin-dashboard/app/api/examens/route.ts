import { NextRequest, NextResponse } from 'next/server';
import { getExamensStats, getRecentExamens, getExamensByNumber } from '@/lib/actions/examens';
import { verifyAdminSession, unauthorizedResponse } from '@/lib/auth/verify-session';

export async function GET(request: NextRequest) {
    if (!(await verifyAdminSession(request))) return unauthorizedResponse();

    const [stats, examens, examensByNumber] = await Promise.all([
        getExamensStats(),
        getRecentExamens(50),
        getExamensByNumber(),
    ]);

    return NextResponse.json({ stats, examens, examensByNumber });
}
