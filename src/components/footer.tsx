import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { personal } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border/70 mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {personal.name}. Built with Next.js &amp;
          Framer Motion.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={personal.linkedin}
            target="_blank"
            className="hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </Link>
          <Link
            href={personal.github}
            target="_blank"
            className="hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </Link>
          <Link
            href={`mailto:${personal.email}`}
            className="hover:text-accent transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
