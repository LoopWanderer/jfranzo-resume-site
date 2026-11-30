import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted";

export function Tag({ children, href, title }: { children: ReactNode; href?: string; title?: string }) {
  if (href) {
    return (
      <Link href={href} title={title} className={`${base} transition-colors hover:border-accent hover:text-accent`}>
        {children}
      </Link>
    );
  }
  return (
    <span className={base} title={title}>
      {children}
    </span>
  );
}
