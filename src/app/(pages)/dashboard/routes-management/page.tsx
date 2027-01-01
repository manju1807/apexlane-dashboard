import type { Metadata } from 'next';
import { RoutesManagement } from './components/routes-management';

export const metadata: Metadata = { title: 'Active Routes' };

export default function Page() {
  return <RoutesManagement />;
}
