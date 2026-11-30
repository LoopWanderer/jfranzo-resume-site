import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { AnchorHTMLAttributes, ReactElement, ReactNode, TableHTMLAttributes } from "react";
import { Mermaid } from "@/components/mermaid";

type CodeElementProps = { className?: string; children?: ReactNode };

function Pre(props: { children?: ReactNode }) {
  const child = props.children as ReactElement<CodeElementProps> | undefined;
  const className = child?.props?.className ?? "";

  if (className.includes("language-mermaid")) {
    const raw = child?.props?.children;
    const chart = Array.isArray(raw) ? raw.join("") : String(raw ?? "");
    return <Mermaid chart={chart} />;
  }

  return (
    <pre className="overflow-x-auto rounded-2xl border border-border bg-card p-4 text-sm">
      {props.children}
    </pre>
  );
}

/** Wide tables scroll inside their own box instead of widening the page on phones. */
function Table(props: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="my-6 overflow-x-auto">
      <table {...props} className="my-0!" />
    </div>
  );
}

function Anchor({ href = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

const components = {
  pre: Pre,
  table: Table,
  a: Anchor,
};

/**
 * Renders a case study / post body. `.md` files are compiled as plain
 * CommonMark + GFM, so characters like `<` and `{` in prose are just text;
 * `.mdx` files get full MDX (JSX components, expressions).
 */
export function MDXContent({ source, format = "mdx" }: { source: string; format?: "md" | "mdx" }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm], format } }}
    />
  );
}
