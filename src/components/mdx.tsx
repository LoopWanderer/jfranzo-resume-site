import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ReactElement, ReactNode } from "react";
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

const components = {
  pre: Pre,
};

export function MDXContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}
