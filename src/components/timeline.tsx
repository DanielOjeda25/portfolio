"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type Job = { company: string; href?: string; role: string; period: string; points: string[] };

/** Work history with a line that draws itself as the page scrolls. */
export function Timeline({ items }: { items: Job[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <ol ref={ref} className="relative flex flex-col gap-10 pl-8">
      <li aria-hidden role="presentation" className="absolute inset-y-2 left-[5px] w-0.5 bg-border">
        <motion.div className="h-full origin-top bg-brand" style={{ scaleY: reduced ? 1 : progress }} />
      </li>
      {items.map((job) => (
        <li key={job.company} className="relative grid gap-x-6 gap-y-1 sm:grid-cols-[11rem_1fr]">
          <motion.span
            aria-hidden
            className="absolute -left-8 top-1.5 size-3 rotate-45 bg-brand"
            initial={reduced ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -25% 0px" }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
          />
          <p className="text-sm tabular-nums text-muted-foreground sm:pt-0.5">{job.period}</p>
          <div>
            <h3 className="font-semibold">
              {job.href ? (
                <a
                  href={job.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border underline-offset-4 hover:decoration-brand"
                >
                  {job.company}
                </a>
              ) : (
                job.company
              )}
            </h3>
            <p className="text-sm text-brand">{job.role}</p>
            {job.points.map((point) => (
              <p key={point} className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
                {point}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
