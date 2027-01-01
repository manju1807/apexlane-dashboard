'use client';

import { useTheme } from 'next-themes';
import { AnimatedThemeToggler } from '@/components/magicui/animated-theme-toggler';
import { buttonVariants } from '@/components/ui/button';
import { useIsClient } from '@/hooks/use-is-client';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  // The saved theme is only known in the browser.
  const isDark = isClient && resolvedTheme === 'dark';

  return (
    <AnimatedThemeToggler
      theme={isDark ? 'dark' : 'light'}
      onThemeChange={setTheme}
      className={buttonVariants({
        variant: 'ghost',
        size: 'icon',
        className: 'rounded-full [&_svg]:size-5',
      })}
    />
  );
}
