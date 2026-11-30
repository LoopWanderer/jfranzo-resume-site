import Image from "next/image";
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

type FigureProps = {
  src: string;
  alt: string;
  /** Pixel size as a plain string (`width="1491"`): next-mdx-remote strips `{…}` expressions. */
  width: string | number;
  height: string | number;
  caption?: ReactNode;
};

/**
 * Captioned image for `.mdx` posts. Clicking opens the full-resolution file in a
 * new tab, since dense diagrams and infographics are hard to read at column width.
 */
function Figure({ src, alt, width, height, caption }: FigureProps) {
  const w = Number(width);
  const h = Number(height);
  if (!(w > 0 && h > 0)) {
    throw new Error(`<Figure src="${src}"> needs numeric width and height, e.g. width="1200" height="800".`);
  }
  return (
    <figure>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-2xl border border-border"
      >
        <Image
          src={src}
          alt={alt}
          width={w}
          height={h}
          sizes="(min-width: 48rem) 45rem, 100vw"
          className="my-0! h-auto w-full"
        />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const components = {
  pre: Pre,
  table: Table,
  a: Anchor,
  Figure,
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
