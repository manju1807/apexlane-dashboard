'use client';

import { usePathname } from 'next/navigation';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';
import { IconTile } from './icon-tile';

const MENU_ITEMS = MENU_STRUCTURE.flatMap(({ items }) => items);

/** The sidebar icon of the open page. */
export function PageIcon() {
  const pathname = usePathname();
  const item = MENU_ITEMS.find(({ href }) => href === pathname);

  return item && <IconTile icon={item.icon} className="size-11 md:size-10" />;
}
