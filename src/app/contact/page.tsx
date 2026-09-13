import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { personal } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${personal.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's build something"
        description="Recruiting for a role, scoping a project, or just want to talk about agentic AI and RAG — drop a note."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-4">
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent"
          >
            <Mail size={18} className="text-accent" />
            <span className="text-sm">{personal.email}</span>
          </a>
          <Link
            href={personal.linkedin}
            target="_blank"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent"
          >
            <LinkedinIcon size={18} className="text-accent" />
            <span className="text-sm">LinkedIn profile</span>
          </Link>
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5">
            <MapPin size={18} className="text-accent" />
            <span className="text-sm">{personal.location}</span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
