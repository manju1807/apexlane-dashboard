'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';
import LogoSVG from '@/custom/svgs/logo-svg';

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="z-30 border-r-0! shadow-card">
      <SidebarHeader className="h-20 justify-center border-b px-4 group-data-[collapsible=icon]:px-2">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-3 overflow-hidden rounded-md font-semibold text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <LogoSVG fill="var(--color-brand)" className="size-8 shrink-0" />
          <span className="whitespace-nowrap">Voyager Pro</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="py-2">
        <nav aria-label="Main" className="flex flex-col gap-2">
          {MENU_STRUCTURE.map(({ group, items }) => (
            <SidebarGroup
              key={group ?? 'main'}
              className="px-3 py-1 group-data-[collapsible=icon]:px-1"
            >
              {group && (
                <SidebarGroupLabel className="text-sidebar-foreground">
                  {group}
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map(({ href, icon: Icon, label }) => {
                    const isActive = pathname === href;
                    return (
                      <SidebarMenuItem key={href}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={label}
                          className="h-10 gap-3 px-3 transition-colors group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-2.5! data-[active=true]:bg-linear-to-r data-[active=true]:from-brand data-[active=true]:to-brand-end data-[active=true]:text-brand-foreground data-[active=true]:shadow-brand data-[active=true]:hover:text-brand-foreground [&>svg]:size-5"
                        >
                          <Link
                            href={href}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={() => setOpenMobile(false)}
                          >
                            <Icon />
                            <span>{label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
