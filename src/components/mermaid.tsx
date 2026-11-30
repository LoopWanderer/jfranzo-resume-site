"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

type State = { status: "loading" } | { status: "ready"; svg: string } | { status: "error" };

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { resolvedTheme } = useTheme();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    const renderId = `mermaid-${id}`;

    import("mermaid").then(async (mod) => {
      const mermaid = mod.default;
      mermaid.initialize({
        startOnLoad: false,
        theme: resolvedTheme === "dark" ? "dark" : "default",
        securityLevel: "strict",
        fontFamily: "var(--font-mono)",
      });
      try {
        const { svg } = await mermaid.render(renderId, chart);
        if (!cancelled) setState({ status: "ready", svg });
      } catch {
        // mermaid leaves its temporary error container in <body> on failure
        document.getElementById(`d${renderId}`)?.remove();
        if (!cancelled) setState({ status: "error" });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  if (state.status === "ready") {
    return (
      <div
        className="my-6 overflow-x-auto rounded-2xl border border-border bg-card p-6 [&_svg]:mx-auto"
        data-mermaid="ready"
        dangerouslySetInnerHTML={{ __html: state.svg }}
      />
    );
  }

  if (state.status === "error") {
    // Show the diagram source rather than a broken or empty box.
    return (
      <pre
        className="my-6 overflow-x-auto rounded-2xl border border-border bg-card p-4 text-xs text-muted"
        data-mermaid="error"
      >
        {chart}
      </pre>
    );
  }

  return (
    <div
      className="my-6 flex min-h-32 items-center justify-center rounded-2xl border border-border bg-card p-6 font-mono text-xs text-muted"
      data-mermaid="loading"
    >
      Rendering diagram…
    </div>
  );
}
