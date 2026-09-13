"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealItem } from "@/components/reveal";
import { Tag } from "@/components/tag";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <RevealItem>
      <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
        <Link
          href={`/projects/${project.slug}`}
          className="group block overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <ArrowUpRight
                size={18}
                className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </div>
            <p className="mt-2 text-sm text-muted line-clamp-3">{project.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </Link>
      </motion.div>
    </RevealItem>
  );
}
