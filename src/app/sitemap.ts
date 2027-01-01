// app/sitemap.ts

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/configs/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ['/'].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  return [...routes];
}
