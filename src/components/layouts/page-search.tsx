'use client';

import { useRouter } from 'next/navigation';
import type { RefObject } from 'react';
import { IconTile } from '@/components/common/icon-tile';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';

const KEY_HINTS = [
  { keys: '↑ ↓', action: 'move' },
  { keys: 'Enter', action: 'open' },
  { keys: 'Esc', action: 'close' },
];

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
      className="[&_[data-slot=command-input-wrapper]>svg]:text-brand [&_[data-slot=command-input-wrapper]>svg]:opacity-100"
    >
      <CommandInput placeholder="Search pages..." />
      <CommandList
        data-scroll="brand"
        className="max-h-[min(24rem,60svh)] pb-2"
      >
        <CommandEmpty>No pages found.</CommandEmpty>
        {MENU_STRUCTURE.map(({ group = 'OVERVIEW', items }) => (
          <CommandGroup key={group} heading={group}>
            {items.map(({ href, icon: Icon, label }) => (
              <CommandItem
                key={href}
                className="gap-3 rounded-md py-2! font-medium data-[selected=true]:bg-brand/15"
                onSelect={() => {
                  onOpenChange(false);
                  router.push(href);
                }}
              >
                <IconTile
                  icon={Icon}
                  size="sm"
                  className="[&_svg]:size-4.5! [&_svg]:text-(--tone-ink)!"
                />
                {label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
      <p
        aria-hidden="true"
        className="flex gap-4 border-t px-4 py-2.5 text-xs text-muted-foreground max-sm:hidden"
      >
        {KEY_HINTS.map(({ keys, action }) => (
          <span key={action} className="flex items-center gap-1.5">
            <kbd className="rounded-sm border bg-muted px-1.5 py-0.5 font-sans font-medium">
              {keys}
            </kbd>
            {action}
          </span>
        ))}
      </p>
    </CommandDialog>
  );
}
