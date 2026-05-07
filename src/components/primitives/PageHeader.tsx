import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
}

export function PageHeader({ title, description, right }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-6 mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-ink-muted max-w-2xl">{description}</p>
        ) : null}
      </div>
      {right ? <div className="text-right text-xs text-ink-muted">{right}</div> : null}
    </div>
  );
}
