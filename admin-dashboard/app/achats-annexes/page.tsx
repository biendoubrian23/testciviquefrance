import { getServicesStats, getServiceUsers, getTotalServicesRevenue } from '@/lib/actions/services';
import AchatsAnnexesClient from './AchatsAnnexesClient';
import { exigerSession } from '@/lib/auth/verify-session';

export const dynamic = 'force-dynamic';

export default async function AchatsAnnexesPage() {
  await exigerSession();
  const [stats, users, totalRevenue] = await Promise.all([
    getServicesStats(),
    getServiceUsers({}),
    getTotalServicesRevenue(),
  ]);

  return (
    <AchatsAnnexesClient 
      initialStats={stats}
      initialUsers={users}
      totalRevenue={totalRevenue}
    />
  );
}
