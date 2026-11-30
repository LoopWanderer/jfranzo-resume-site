"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealItem } from "@/components/reveal";
import { Tag } from "@/components/tag";
import type { ProjectSummary } from "@/lib/projects";

/** `compact` drops the summary and tags, for narrow grids like "Related case studies". */
export function ProjectCard({ project, compact = false }: { project: ProjectSummary; compact?: boolean }) {
  const industry = project.industries[0];
  const sector = project.sectors[0]?.label;

  return (
    <RevealItem className="h-full">
      <motion.div
        className="h-full"
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <Link
          href={`/projects/${project.slug}`}
          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="relative aspect-4/3 overflow-hidden border-b border-border">
            <Image
              src={project.cover}
              alt={project.gallery?.[0]?.caption ?? project.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className={compact ? "flex flex-1 flex-col p-4" : "flex flex-1 flex-col p-6"}>
            {(sector || industry) && (
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-accent" title={industry}>
                {sector ?? industry}
              </p>
            )}
            <div className="mt-2 flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <ArrowUpRight
                size={18}
                className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </div>
            {project.subtitle && (
              <p className="mt-1 text-sm font-medium line-clamp-2">{project.subtitle}</p>
            )}
            {!compact && <p className="mt-2 text-sm text-muted line-clamp-3">{project.summary}</p>}
            {!compact && project.skillAreas.length > 0 && (
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                {project.skillAreas.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            )}
          </div>
        </Link>
      </motion.div>
    </RevealItem>
  );
}
