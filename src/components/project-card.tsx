"use client";

import type { Project } from "@/data/content";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";

export function ProjectCard({ project, visit }: { project: Project; visit: string }) {
  const { title, href, image, role, description, tags } = project;

  // The card leans toward the mouse and a light follows it. Styles live in globals.css.
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const style = e.currentTarget.style;
    style.setProperty("--x", `${x * 100}%`);
    style.setProperty("--y", `${y * 100}%`);
    style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
    style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card hover:border-brand"
    >
      <div className="relative aspect-video overflow-hidden border-b">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 496px, 100vw"
          className="object-cover object-left-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                  {title}
                  <span className="sr-only"> ({visit})</span>
                </a>
              ) : (
                title
              )}
            </h3>
            <p className="text-sm text-brand">{role}</p>
          </div>
          {href && (
            <ArrowUpRight
              className="mt-1 size-5 shrink-0 text-muted-foreground transition group-hover:text-brand motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden
            />
          )}
        </div>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>
        {tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag) => (
              <li key={tag} className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
