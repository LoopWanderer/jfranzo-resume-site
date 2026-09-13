import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        This route wasn&rsquo;t in the training data.
      </h1>
      <p className="mt-3 text-muted">
        The page you&rsquo;re looking for doesn&rsquo;t exist, or moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
      >
        Back home
      </Link>
    </div>
  );
}
