import type { CSSProperties, ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './app-sidebar';
import { Navbar } from './navbar';

const SIDEBAR_SIZES = {
  '--sidebar-width': 'var(--app-sidebar-width)',
  '--sidebar-width-icon': '4rem',
} as CSSProperties;

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider style={SIDEBAR_SIZES}>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <div className="mx-auto w-full max-w-[106rem] px-4 pb-4 xl:pb-3 short:pb-2">
          <Navbar />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
