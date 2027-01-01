'use client';

import { ThemeToggle } from '@/components/features/theme-toggle';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';
import { Menu, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';
import MobileSidebar from '../sidebar/mobile-sidebar';

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const router = useRouter();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === '/') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const results = MENU_STRUCTURE.flatMap(({ items }) => items).filter(
    ({ label, isDisabled }) =>
      !isDisabled && label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    setQuery('');
  };

  const goTo = (href: string) => {
    handleOpenChange(false);
    router.push(href);
  };

  return (
    <>
      <nav className="flex items-center justify-between p-4 bg-card shadow-custom-nav m-2 mx-4 rounded-md">
        {/* Left side - Search */}
        <div className="flex-1 max-w-xl">
          <div className="flex flex-row gap-1">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant={'ghost'}
                  className="text-sm text-muted-foreground px-2.5 py-1 md:hidden"
                >
                  <Menu className="size-5 text-muted-foreground" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <MobileSidebar />
              </SheetContent>
            </Sheet>
            <Button
              variant={'ghost'}
              className="text-sm text-muted-foreground px-2.5 py-1 flex flex-row gap-1 items-center"
              onClick={() => setOpen(true)}
              aria-label="Search pages"
            >
              <Search className="size-5 text-foreground mr-2" />
              <span className="hidden md:flex">Search (Ctrl+/)</span>
            </Button>
          </div>
        </div>
        {/* Right side - Theme Toggle */}
        <div className="flex items-center ml-4">
          <ThemeToggle />
        </div>
      </nav>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          className="sm:max-w-xl p-0 gap-0"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">Search pages</DialogTitle>
          <form
            className="flex items-center border-b pl-3 pr-10"
            onSubmit={(event) => {
              event.preventDefault();
              if (results.length > 0) {
                goTo(results[0].href);
              }
            }}
          >
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <Input
              className="h-16 bg-transparent border-0 focus-visible:ring-0"
              placeholder="Search pages..."
              aria-label="Search pages"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <div className="p-4 space-y-1 text-muted-foreground">
            {results.map(({ href, icon: Icon, label }) => (
              <Button
                key={href}
                variant="ghost"
                className="w-full justify-start gap-3"
                onClick={() => goTo(href)}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
            {results.length === 0 && (
              <p className="p-2 text-sm">No pages found.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;
