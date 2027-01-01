import type { ReactNode } from 'react';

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
        <div className="min-w-0">
          <h1 className="text-2xl font-medium xl:text-[22px]/7">{title}</h1>
          <p className="text-sm text-muted-foreground xl:text-[13px]/4.5">
            {description}
          </p>
        </div>
        {actions}
      </header>
      {children}
    </div>
  );
}
