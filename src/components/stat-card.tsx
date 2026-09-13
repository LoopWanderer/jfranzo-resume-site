import { RevealItem } from "@/components/reveal";

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <RevealItem className="rounded-2xl border border-border bg-card px-6 py-8 text-center">
      <p className="text-gradient text-3xl font-semibold sm:text-4xl">{value}</p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </RevealItem>
  );
}
