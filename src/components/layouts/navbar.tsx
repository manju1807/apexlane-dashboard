'use client';

import { Search } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/features/theme-toggle';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

// Loaded on first use, so the search code is not part of every page.
const PageSearch = dynamic(() => import('./page-search'), { ssr: false });

export function Navbar() {
  // Undefined until the first use, then whether the search is open.
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>();
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === '/') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="sticky top-0 z-20 -mx-4 bg-background p-4 xl:py-3 short:py-2">
      <div className="flex items-center gap-2 rounded-md border bg-card p-3 shadow-card xl:h-12 xl:py-0 short:h-11">
        <SidebarTrigger className="size-9 text-muted-foreground" />
        <Separator orientation="vertical" className="h-6!" />
        <Button
          ref={searchButtonRef}
          variant="ghost"
          className="text-muted-foreground"
          onClick={() => setIsSearchOpen(true)}
          aria-label="Search pages"
        >
          <Search />
          <span className="hidden sm:inline">Search pages</span>
          <kbd className="hidden rounded-sm border bg-muted px-1.5 font-sans text-xs sm:inline">
            Ctrl /
          </kbd>
        </Button>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
      {isSearchOpen !== undefined && (
        <PageSearch
          open={isSearchOpen}
          onOpenChange={setIsSearchOpen}
          triggerRef={searchButtonRef}
        />
      )}
    </div>
  );
}
