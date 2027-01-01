import type { ReactNode } from 'react';
import { PageIcon } from './page-icon';

interface PageProps {
  title: string;
  description: string;
  /** Controls shown beside the title on wide screens. */
  actions?: ReactNode;
  children: ReactNode;
}

export function Page({ title, description, actions, children }: PageProps) {
  return (
    <div className="reveal flex flex-col gap-4 xl:gap-3 short:gap-2">
      <header className="flex flex-col justify-between gap-3 xl:flex-row xl:items-end">
        <div className="flex items-center gap-3">
          <PageIcon />
          <div className="min-w-0">
            <h1 className="text-xl/7 font-semibold tracking-tight text-[color-mix(in_oklab,var(--color-brand)_45%,var(--color-foreground))] xl:text-lg/7 dark:text-foreground">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground xl:text-[13px]/4.5">
              {description}
            </p>
          </div>
        </div>
        {actions}
      </header>
      {children}
    </div>
  );
}
