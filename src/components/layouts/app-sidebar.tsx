'use client';

import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { signOut } from '@/app/sign-in/actions';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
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
import { cn } from '@/lib/utils';

// Narrower screens start with an icon menu, which leaves room for two columns.
const WIDE_SCREEN = '(width >= 80rem)';

const MENU_BUTTON =
  'h-10 gap-3 px-3 whitespace-nowrap transition-colors group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-2.5! [&>svg]:size-5 short:h-9';

// Browsers cannot animate one gradient into another, so the strong one fades in on top.
const LOG_OUT_BUTTON = cn(
  'tone-destructive relative isolate justify-center bg-linear-to-r from-(--tone-soft) to-[color-mix(in_srgb,var(--tone-soft)_55%,var(--color-card))] font-medium text-(--tone-ink)',
  'before:absolute before:inset-0 before:-z-10 before:bg-linear-to-r before:from-destructive-900 before:to-destructive-600 before:opacity-0 before:transition-opacity before:duration-300 before:ease-out hover:before:opacity-100 focus-visible:before:opacity-100',
  'transition-[color,box-shadow] duration-300 ease-out hover:text-white hover:shadow-[0_4px_12px_rgb(191_57_61/0.3)] focus-visible:text-white active:text-white',
  '[&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:translate-x-0.5'
);

export function AppSidebar() {
  const pathname = usePathname();
  const { setOpen, setOpenMobile } = useSidebar();

  // biome-ignore lint/correctness/useExhaustiveDependencies: setOpen changes with every toggle, which must not undo the toggle.
  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const handleChange = () => setOpen(query.matches);
    handleChange();
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return (
    // The same space above and below as the top bar and the page.
    <Sidebar
      variant="floating"
      collapsible="icon"
      className="z-30 py-4 pr-0 pl-4 xl:py-3 short:py-2"
    >
      {/* As high as the top bar. */}
      <SidebarHeader className="h-15.25 justify-center border-b px-4 xl:h-11.75 short:h-10.75">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-3 overflow-hidden rounded-md font-semibold text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <LogoSVG
            fill="var(--color-brand)"
            className="size-8 shrink-0 xl:size-7"
          />
          <span className="whitespace-nowrap">Voyager Pro</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="py-2">
        <nav aria-label="Main" className="flex flex-col gap-2 short:gap-1">
          {MENU_STRUCTURE.map(({ group, items }) => (
            <SidebarGroup
              key={group ?? 'main'}
              className="px-3 py-1 short:py-0"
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
                          className={cn(
                            MENU_BUTTON,
                            'data-[active=true]:bg-linear-to-r data-[active=true]:from-brand data-[active=true]:to-brand-end data-[active=true]:text-brand-foreground data-[active=true]:shadow-brand data-[active=true]:hover:text-brand-foreground'
                          )}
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
      <SidebarFooter className="border-t p-3 short:py-2">
        <form action={signOut}>
          <SidebarMenuButton
            type="submit"
            tooltip="Log out"
            className={cn(MENU_BUTTON, LOG_OUT_BUTTON)}
          >
            <LogOut />
            <span className="group-data-[collapsible=icon]:sr-only">
              Log out
            </span>
          </SidebarMenuButton>
        </form>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
