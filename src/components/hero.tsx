"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { personal } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 pb-20 pt-16 sm:pt-24 md:flex-row md:gap-16">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="flex-1 text-center md:text-left"
      >
        <motion.p
          variants={item}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-muted"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-3 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-accent-3" />
          </span>
          Open to work
        </motion.p>

        <motion.h1
          variants={item}
          className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
        >
          Hi, I&rsquo;m {personal.name.split(" ")[0]} —{" "}
          <span className="text-gradient">{personal.title}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-lg text-muted md:mx-0 mx-auto"
        >
          {personal.heroLines[0]} {personal.heroLines[1]}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start justify-center"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            View Case Studies
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <FileDown size={16} />
            Resume
          </Link>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted md:justify-start"
        >
          <span>8+ yrs shipping production AI</span>
          <span className="hidden sm:inline">·</span>
          <span>Agentic AI &amp; RAG</span>
          <span className="hidden sm:inline">·</span>
          <span>Computer Vision</span>
          <span className="hidden sm:inline">·</span>
          <span>Full-Stack</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative shrink-0"
      >
        <div className="absolute inset-0 -z-10 animate-drift rounded-full bg-gradient-to-tr from-accent via-accent-3 to-accent-2 opacity-30 blur-2xl" />
        <div className="glow-border relative size-40 overflow-hidden rounded-full border border-border bg-card sm:size-52">
          <Image
            src="/images/avatar.jpg"
            alt={personal.name}
            fill
            sizes="(min-width: 640px) 13rem, 10rem"
            className="object-cover"
            priority
          />
        </div>
      </motion.div>
    </section>
  );
}
