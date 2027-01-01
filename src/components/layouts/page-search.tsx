'use client';

import { useRouter } from 'next/navigation';
import type { RefObject } from 'react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';

interface PageSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Gets the focus back when the search closes. */
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export default function PageSearch({
  open,
  onOpenChange,
  triggerRef,
}: PageSearchProps) {
  const router = useRouter();

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        triggerRef.current?.focus();
      }}
      title="Search pages"
      description="Type a page name, then press Enter to open it"
    >
      <CommandInput placeholder="Search pages..." />
      <CommandList className="pb-2">
        <CommandEmpty>No pages found.</CommandEmpty>
        {MENU_STRUCTURE.map(({ group = 'OVERVIEW', items }) => (
          <CommandGroup key={group} heading={group}>
            {items.map(({ href, icon: Icon, label }) => (
              <CommandItem
                key={href}
                onSelect={() => {
                  onOpenChange(false);
                  router.push(href);
                }}
              >
                <Icon />
                {label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
