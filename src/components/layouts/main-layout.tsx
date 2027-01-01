import type { ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './app-sidebar';
import { Navbar } from './navbar';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <div className="mx-auto w-full max-w-[86rem] px-4 pb-6">
          <Navbar />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
