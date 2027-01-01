// app/sitemap.ts

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/configs/site';
import { MENU_STRUCTURE } from '@/constants/sidebar/sidebar';

export default function sitemap(): MetadataRoute.Sitemap {
  return MENU_STRUCTURE.flatMap(({ items }) => items).map(({ href }) => ({
    url: new URL(href, siteConfig.url).href,
    lastModified: new Date().toISOString().split('T')[0],
  }));
}
