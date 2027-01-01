// app/robots.ts

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/configs/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
