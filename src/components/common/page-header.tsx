interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header>
      <h1 className="text-h4">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </header>
  );
}
