import './globals.css';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/app/providers/theme-provider';
import { metadata, siteConfig, viewport } from '@/configs/site';

export { metadata, viewport };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={siteConfig.fonts.inter.variable}
      suppressHydrationWarning
    >
      {/* Extensions such as Grammarly add attributes to body before React loads. */}
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
