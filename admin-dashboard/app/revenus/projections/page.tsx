import { getSubscriptionStats } from '@/lib/actions/subscriptions';
import ProjectionsClient from './ProjectionsClient';
import { exigerSession } from '@/lib/auth/verify-session';

export const dynamic = 'force-dynamic';

export default async function ProjectionsPage() {
  await exigerSession();
  const stats = await getSubscriptionStats();

  return (
    <ProjectionsClient 
      currentStandard={stats.totalStandard}
      currentPremium={stats.totalPremium}
    />
  );
}
