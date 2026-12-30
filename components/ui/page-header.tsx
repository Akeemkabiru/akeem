import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  children: ReactNode;
}

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="wrap grid gap-x-8 gap-y-6 pt-14 pb-16 md:grid-cols-12 md:pt-24 md:pb-24">
      <h1 className="text-display md:col-span-7">{title}</h1>
      <div className="max-w-prose text-lead text-muted md:col-span-5 md:pt-2">{children}</div>
    </header>
  );
}
